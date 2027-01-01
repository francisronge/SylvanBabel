#!/usr/bin/env node
// Plan the same checks locally and in GitHub Actions without installing dependencies.
// Usage:
//   node scripts/ciChangeScope.mjs --files <file> [--before <commit>] [--github-output]
//     one changed file per line, as a path or as "status<TAB>path" with the
//     GitHub files API status (added, modified, removed, renamed, ...).
//     --before names the commit the change starts from, to tell a new look
//     from any other edit
//   node scripts/ciChangeScope.mjs --base origin/main     (committed and uncommitted changes)
//   node scripts/ciChangeScope.mjs --all [--github-output]  (nightly and manual runs)

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { BROWSER_SPECS, browserShards, checkBrowserOwnership } from './browserSuites.mjs';
import { offlineShards } from './ciTestShard.mjs';
import { importClosure } from './importGraph.mjs';
import { colourClasses, onlyLookChanged } from './lookChange.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// What the Replay jobs run (package.json scripts and .github/workflows).
export const REPLAY_ENTRY_POINTS = [
  'scripts/auditReplayVisuals.mjs',
  'scripts/compareReplayCorpus.mjs',
  'scripts/replayCorpusSnapshot.mjs',
  'scripts/buildCorpusArchiveManifest.mjs',
  'scripts/checkRendererPerformance.mjs',
  'scripts/verifyBrowserVisual.mjs',
  'scripts/auditReplayBrowser.mjs'
];

// Shared renderer build inputs. The app's static files and Vite server are outside the renderer harness.
export const REPLAY_FIXED_INPUTS = ['package.json', 'package-lock.json', 'tsconfig.json', 'tailwind.config.cjs'];

// A checkout does not change while a scope is decided, so what is read from it is read once.
const perCheckout = read => {
  const known = new Map();
  return root => {
    if (!known.has(root)) known.set(root, read(root));
    return known.get(root);
  };
};
const importCache = perCheckout(() => new Map());

const REPOSITORY_FILE = /^[\w./-]+\.(?:mjs|cjs|js|ts|tsx|json|css)$/;

/** The repository files the package.json commands running a Replay entry point
 * name as arguments: `--exceptions tests/helpers/visualExceptions.mjs`, the
 * layout fingerprint. No import statement reaches them. */
export function replayCommandInputs(root = repoRoot) {
  const { scripts } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const inputs = new Set();
  for (const command of Object.values(scripts)) {
    if (!REPLAY_ENTRY_POINTS.some(entry => command.includes(entry))) continue;
    for (const word of command.split(/\s+/)) {
      if (REPOSITORY_FILE.test(word) && fs.existsSync(path.join(root, word))) inputs.add(word);
    }
  }
  return inputs;
}

const readReplaySurface = perCheckout(root => new Set([...importClosure(REPLAY_ENTRY_POINTS, root, { runtimeOnly: true, cache: importCache(root) }), ...replayCommandInputs(root)]));
export const replaySurface = (root = repoRoot) => readReplaySurface(root);

// The modules behind each `page` of a browser spec. A Library spec walks in
// through public Babel, but the app around the Library is only its door.
export const BROWSER_PAGES = {
  public: ['index.html', 'index.tsx', 'publicApp/main.tsx'],
  library: ['components/library/Entry.tsx', 'components/library/Library.tsx', 'components/library/library.css', 'styles.css']
};

// What a spec with `tree: false` leaves out: the component that prepares and
// draws a tree, and the drawing's own styles. What only these reach (the
// renderer, the Replay compiler, the layout workers) is judged by the specs
// that look at the drawn tree.
export const TREE_DRAWING = ['components/AsyncTreeVisualizer.tsx', 'components/TreeVisualizer.tsx', 'components/renderer/relation-visuals.css'];

// What every browser spec runs on. A path ending in "/" covers its folder.
export const BROWSER_FIXED_INPUTS = [
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'vite.config.ts',
  'tailwind.config.cjs',
  'postcss.config.cjs',
  'scripts/browserSuites.mjs',
  'scripts/runBrowserVerification.mjs',
  'scripts/checkBrowserShardReceipts.mjs',
  'scripts/buildVersionPlugin.mjs',
  'scripts/thirdPartyNoticesPlugin.mjs'
];

// Files here reach a browser only when a spec, the app it opens or a helper
// imports or names them. Vite's configuration also loads the parse server, but
// every spec answers /api/parse itself, and the offline tests run that server.
// A file anywhere else that no spec reaches is unknown, and runs every spec.
const OUTSIDE_BROWSER = ['.github/', '.agents/', '.gitignore', '.env.example', 'LICENSE', 'LICENSES/', 'NOTICE',
  'public/', 'api/', 'bench/', 'contractQualification/', 'derivationalDatabase/', 'docs/', 'fixtures/', 'scripts/',
  'server/', 'tests/', 'vercel.json', 'eslint.config.js'];

const isRepositoryFile = (root, file) => fs.existsSync(path.join(root, file)) && fs.statSync(path.join(root, file)).isFile();
const underFolder = (file, folders) => folders.some(folder => folder.endsWith('/') ? file.startsWith(folder) : file === folder);

// The start of every string that names a file: 'fixtures/showcase/' + name,
// '../../fixtures/a.json', 'PRIVACY.md', 'captureReplayArtifact.mjs'.
const NAMED_PATH = /['"`](?:\.{0,2}\/)*([\w-][\w./-]*)/g;

/** What one browser spec can see change: `files` it reaches, and `folders` it
 * picks a file from by a name built at run time. It reaches its own imports, the
 * app it opens, and the files the spec, its helpers and its scripts name. */
export function browserReach(spec, root = repoRoot) {
  const cache = importCache(root);
  const follow = entries => importClosure(entries, root, { cache, runtimeOnly: true, without: spec.tree === false ? TREE_DRAWING : [] });
  const pages = BROWSER_PAGES[spec.page] ?? [];
  if (spec.page && !pages.length) throw Error(`${spec.file} opens an unknown page: ${spec.page}`);
  const files = follow([`tests/browser/${spec.file}`, ...pages]);
  const folders = new Set(spec.page ? ['public/library/'] : []);
  if (spec.page === 'public') files.add('public/farmer-tree.json');
  const tools = [...files].filter(file => /^(?:tests|scripts)\//.test(file) && SOURCE_FILE.test(file));
  for (const tool of tools) {
    for (const [, named] of fs.readFileSync(path.join(root, tool), 'utf8').matchAll(NAMED_PATH)) {
      const file = [named, `scripts/${named}`].find(candidate => isRepositoryFile(root, candidate));
      if (file) {
        for (const reached of SOURCE_FILE.test(file) ? follow([file]) : [file]) files.add(reached);
      } else if (/^(?:fixtures|docs)\//.test(named)) folders.add(named.slice(0, named.lastIndexOf('/') + 1));
    }
  }
  return { files, folders: [...folders] };
}

const browserReaches = perCheckout(root => BROWSER_SPECS.map(spec => ({ spec, ...browserReach(spec, root) })));

/** The browser specs a list of changes can affect, in manifest order. */
export function browserSpecsFor(changes, { root = repoRoot } = {}) {
  const reaches = browserReaches(root);
  // Reached only through imports TypeScript erases (types.ts): no code runs.
  const typesOnly = importClosure(Object.values(BROWSER_PAGES).flat(), root, { cache: importCache(root) });
  const selected = new Set();
  for (const { status, file } of changes) {
    if (underFolder(file, BROWSER_FIXED_INPUTS)) return BROWSER_SPECS;
    const reaching = reaches.filter(({ files, folders }) => files.has(file) || (!file.endsWith('.md') && underFolder(file, folders)));
    for (const { spec } of reaching) selected.add(spec);
    const known = reaching.length || file.endsWith('.md') || underFolder(file, OUTSIDE_BROWSER) || typesOnly.has(file)
      // Typecheck and the build fail while anything still imports a deleted module.
      || (status === 'removed' && /\.tsx?$/.test(file));
    if (!known) return BROWSER_SPECS;
  }
  return BROWSER_SPECS.filter(spec => selected.has(spec));
}

const SOURCE_FILE = /\.(?:mjs|cjs|js|ts|tsx)$/;
const offlineFiles = perCheckout(root => fs.readdirSync(path.join(root, 'tests'))
  .filter(name => name.endsWith('.test.mjs')).sort().map(name => 'tests/' + name));

// Tests also run CLIs as child processes, load components by path, and walk fixture directories.
// Keep those edges beside the import graph instead of assigning tests to broad product areas.
const testInputs = perCheckout(root => {
  const cache = importCache(root);
  // A fingerprint hashes source files as data. It does not execute those files.
  const follow = entries => importClosure(entries, root, { cache, runtimeOnly: true, without: ['scripts/captureContractFingerprint.mjs'] });
  const byInput = new Map();
  const add = (file, test) => {
    if (!byInput.has(file)) byInput.set(file, new Set());
    byInput.get(file).add(test);
  };
  for (const test of offlineFiles(root)) {
    // The routing tests name examples from every subsystem without executing them.
    if (test === 'tests/ciChangeScope.test.mjs') {
      for (const file of [test, ...ROUTING]) add(file, test);
      continue;
    }
    const files = follow([test]);
    for (const tool of [...files].filter(file => file.startsWith('tests/') && SOURCE_FILE.test(file))) {
      const source = fs.readFileSync(path.join(root, tool), 'utf8');
      for (const [, named] of source.matchAll(NAMED_PATH)) {
        if (!/\.[\w-]+$/.test(named)) continue;
        const candidate = [named, 'scripts/' + named].find(file => isRepositoryFile(root, file));
        if (!candidate || files.has(candidate)) continue;
        if (SOURCE_FILE.test(candidate)) for (const file of follow([candidate])) files.add(file);
        else files.add(candidate);
      }
    }
    for (const file of files) add(file, test);
    if (files.has('tests/helpers/fixtureRecords.mjs') || files.has('tests/helpers/replayInvariantCorpus.mjs')
      || files.has('scripts/buildCorpusArchiveManifest.mjs')) add('fixtures/', test);
  }
  for (const test of ['tests/contractFingerprintCoverage.test.mjs', 'tests/privateArtifactModes.test.mjs', 'tests/runBabelBatch.test.mjs']) {
    add('scripts/captureContractFingerprint.mjs', test);
  }
  // The batch CLI dispatches by provider, so its import graph ends at spawn().
  for (const file of follow(['scripts/runAnthropicQualification.mjs', 'scripts/runCodexQualification.mjs',
    'scripts/runBackgroundQualification.mjs', 'tests/helpers/batchProviderStub.mjs'])) {
    add(file, 'tests/runBabelBatch.test.mjs');
  }
  return byInput;
});

const ROUTING = ['scripts/ciChangeScope.mjs', 'scripts/lookChange.mjs', 'scripts/importGraph.mjs', 'scripts/ciTestShard.mjs',
  'scripts/browserSuites.mjs', 'scripts/testFileSeconds.mjs'];
const dependencies = ['package.json', 'package-lock.json'];
const buildConfig = ['vite.config.ts', 'tailwind.config.cjs', 'postcss.config.cjs', 'tsconfig.json',
  'scripts/buildVersionPlugin.mjs', 'scripts/thirdPartyNoticesPlugin.mjs'];
const appInputs = perCheckout(root => importClosure(['index.tsx', 'publicApp/main.tsx'], root,
  { cache: importCache(root), runtimeOnly: true }));
const parseInputs = perCheckout(root => importClosure(['scripts/verifyParseContract.mjs'], root));
const replayInputs = perCheckout(root => {
  const follow = entries => importClosure(entries, root, { cache: importCache(root), runtimeOnly: true });
  return {
    geometry: new Set([...follow(['scripts/auditReplayVisuals.mjs']), ...replayCommandInputs(root)]),
    motion: follow(['scripts/compareReplayCorpus.mjs', 'scripts/replayCorpusSnapshot.mjs', 'scripts/buildCorpusArchiveManifest.mjs']),
    performance: follow(['scripts/checkRendererPerformance.mjs']),
    visual: follow(['scripts/verifyBrowserVisual.mjs', 'scripts/auditReplayBrowser.mjs'])
  };
});

const parseLine = line => {
  const split = line.indexOf('\t');
  return split < 0 ? { status: 'modified', file: line } : { status: line.slice(0, split), file: line.slice(split + 1) };
};

/** Whether the change only alters how the interface looks and what it says: at
 * least one such component, and beside them only tests and documents. */
function onlyLook(changes, before, root) {
  const read = file => fs.readFileSync(path.join(root, file), 'utf8');
  const beside = ({ file }) => file.endsWith('.md') || (file.startsWith('tests/') && file.endsWith('.test.mjs'));
  const components = changes.filter(change => !beside(change));
  if (!before || !components.length || changes.some(({ status, file }) => status !== 'modified' || !isRepositoryFile(root, file))) return false;
  const classes = colourClasses(read('styles.css'));
  return components.every(({ file }) => onlyLookChanged(file, before(file), read(file), { classes, coloursOnly: replaySurface(root).has(file) }));
}

/** Plans the checks for the changed files. `before(file)` returns a file as it
 * was. A change of look needs no checks; without `before` no edit counts as one. */
export function changeScope(changedFiles, { root = repoRoot, before } = {}) {
  const changes = changedFiles.filter(line => line.trim()).map(parseLine);
  const files = changes.map(change => change.file);
  if (onlyLook(changes, before, root)) {
    return { full: false, look: true, links: files.some(file => file.endsWith('.md')), workflows: false,
      checks: { typecheck: false, build: false, parse: false, exceptions: false, audit: false }, offline: [], browser: [],
      geometry: false, motion: false, performance: false, visual: false, replay: false, replayFiles: [] };
  }
  // The files API caps responses at 3,000. Manual and nightly runs use the same full plan.
  const full = !files.length || files.length >= 3000 || files.some(file => dependencies.includes(file));
  const touches = predicate => full || files.some(predicate);
  const workflows = touches(file => file.startsWith('.github/workflows/'));
  const links = touches(file => underFolder(file, ['README.md', 'THIRD_PARTY_NOTICES.md', 'TRADEMARKS.md',
    'docs/', 'public/', 'LICENSE', 'LICENSES/', 'NOTICE', 'scripts/verifyReleaseAssets.mjs']))
    || changes.some(change => ['renamed', 'removed'].includes(change.status));
  const typecheck = touches(file => /\.tsx?$/.test(file) || file === 'tsconfig.json'
    || (file.endsWith('.js') && appInputs(root).has(file)));
  const build = touches(file => appInputs(root).has(file) || buildConfig.includes(file)
    || (file.endsWith('.css') && !file.startsWith('docs/'))
    || ['index.html', 'scripts/verifyReleaseAssets.mjs', 'scripts/libraryAssets.mjs'].includes(file)
    || file.startsWith('public/library/'));
  const parse = touches(file => parseInputs(root).has(file) || file.startsWith('fixtures/normalized/'));
  const exceptions = touches(file => /tests\/helpers\/.*Exceptions\.mjs$/.test(file)
    || ['tests/helpers/findings.mjs', 'scripts/checkExceptionGrowth.mjs'].includes(file));
  const checks = { typecheck, build, parse, exceptions, audit: full };

  const surfaces = replayInputs(root);
  const fixture = file => file.startsWith('fixtures/') && file.endsWith('.json') && !file.startsWith('fixtures/raw/');
  const rendering = file => REPLAY_FIXED_INPUTS.includes(file) || (file.startsWith('components/renderer/') && !file.endsWith('.md'))
    || ['components/TreeVisualizer.tsx', 'components/AsyncTreeVisualizer.tsx'].includes(file);
  const geometry = touches(file => rendering(file) || surfaces.geometry.has(file) || fixture(file));
  const motion = touches(file => rendering(file) || surfaces.motion.has(file) || fixture(file));
  const performance = touches(file => rendering(file) || surfaces.performance.has(file));
  const visual = touches(file => rendering(file) || surfaces.visual.has(file));
  const replayFiles = files.filter(file => rendering(file) || fixture(file) || replaySurface(root).has(file));

  const selected = new Set();
  const inputs = testInputs(root);
  for (const file of files) {
    if (file.startsWith('.github/workflows/')) selected.add('tests/ciChangeScope.test.mjs');
    if (file === 'scripts/checkExceptionGrowth.mjs') selected.add('tests/exceptionGrowth.test.mjs');
    if (['scripts/libraryAssets.mjs', 'scripts/verifyReleaseAssets.mjs'].includes(file)) selected.add('tests/releaseAssets.test.mjs');
    for (const name of inputs.get(file) ?? []) selected.add(name);
    if (fixture(file) || file.startsWith('fixtures/raw/')) for (const name of inputs.get('fixtures/') ?? []) selected.add(name);
    if (file.startsWith('public/library/')) selected.add('tests/releaseAssets.test.mjs');
    if (file === 'public/farmer-tree.json') selected.add('tests/publicApp.test.mjs');
  }
  const offline = offlineFiles(root).filter(file => full || selected.has(file));
  if (full || files.some(file => file.startsWith('tests/browser/') || file === 'scripts/browserSuites.mjs')) {
    checkBrowserOwnership(fs.readdirSync(path.join(root, 'tests/browser')));
  }
  const browser = full ? BROWSER_SPECS : browserSpecsFor(changes, { root });
  return { full, look: false, links, workflows, checks, offline, browser, geometry, motion, performance, visual,
    replay: geometry || motion || performance || visual, replayFiles };
}

// The workflow uses this list both to start jobs and to reject missing or skipped results.
export function ciPlan(scope) {
  const required = [];
  if (Object.values(scope.checks).some(Boolean)) required.push('contract');
  if (scope.offline.length) required.push('offline-tests');
  if (scope.geometry) required.push('replay-offline-shard', 'replay-offline');
  if (scope.motion) required.push('corpus-motion-shard', 'corpus-motion');
  if (scope.browser.length) required.push('browser');
  if (scope.performance) required.push('performance');
  return {
    required, links: scope.links, workflows: scope.workflows, checks: scope.checks,
    offline: offlineShards(scope.offline),
    specs: scope.browser.map(spec => spec.file).join(','),
    browser: browserShards(scope.browser).map(({ shard, image }) => ({ shard, image }))
  };
}

const GIT_STATUS = { A: 'added', M: 'modified', D: 'removed', R: 'renamed', C: 'copied', T: 'changed' };

/** Reads files as they were at `commit`; null for one it lacks. */
const filesAt = commit => file => {
  try {
    return execFileSync('git', ['show', `${commit}:${file}`], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 });
  } catch { return null; }
};

function changedSince(base) {
  const git = (...args) => execFileSync('git', args, { cwd: repoRoot, encoding: 'utf8' }).split('\n').filter(Boolean);
  // A rename lists both paths; each is reported as renamed.
  const fromDiff = (...range) => git('diff', '--name-status', ...range).flatMap(line => {
    const [code, ...paths] = line.split('\t');
    return paths.map(file => `${GIT_STATUS[code[0]] ?? 'changed'}\t${file}`);
  });
  return [...new Set([...fromDiff(`${base}...HEAD`), ...fromDiff('HEAD'),
    ...git('ls-files', '--others', '--exclude-standard').map(file => `added\t${file}`)])];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { files: { type: 'string' }, base: { type: 'string' }, before: { type: 'string' }, all: { type: 'boolean' }, 'github-output': { type: 'boolean' } } });
  if ([values.files, values.base, values.all].filter(Boolean).length !== 1) throw Error('Pass exactly one of --files, --base or --all.');
  const files = values.all ? [] : values.files ? fs.readFileSync(values.files, 'utf8').split('\n') : changedSince(values.base);
  const count = files.filter(line => line.trim()).length;
  if (values.base && !count) {
    console.log('No changes against ' + values.base);
    process.exit(0);
  }
  const start = values.base ? execFileSync('git', ['merge-base', values.base, 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim() : values.before;
  const scope = changeScope(files, { before: start && filesAt(start) });
  const plan = ciPlan(scope);
  const jobs = browserShards(scope.browser);
  const labels = Object.entries({ links: plan.links, workflows: plan.workflows, ...plan.checks,
    geometry: scope.geometry, motion: scope.motion, performance: scope.performance, 'local painted Replay': scope.visual })
    .filter(([, run]) => run).map(([name]) => name);
  console.log(`${count} changed files. Checks: ${labels.join(', ') || 'none beyond selected tests'}`);
  console.log(`Offline: ${scope.offline.length} of ${offlineFiles(repoRoot).length} files across ${plan.offline.length} jobs`);
  console.log(scope.offline.join(' '));
  console.log(`Browser: ${scope.browser.length} of ${BROWSER_SPECS.length} specs across ${jobs.length} jobs`);
  for (const { shard, image, specs } of jobs) console.log(`  ${image} (${shard}): ${specs.map(spec => spec.file).join(', ')}`);
  if (scope.look) console.log('Only the look of the interface changed. It can merge without checks.');
  for (const file of scope.replayFiles.slice(0, 20)) console.log(`  Replay input: ${file}`);
  if (values['github-output']) {
    // Standalone scripts can lack a test importer. Syntax-check them without executing their side effects.
    for (const line of files) {
      const { file } = parseLine(line);
      if (/^(?:scripts|server|api|contractQualification)\/.*\.[cm]?js$/.test(file) && isRepositoryFile(repoRoot, file)) {
        execFileSync(process.execPath, ['--check', file], { cwd: repoRoot, stdio: 'inherit' });
      }
    }
    if (process.env.GITHUB_STEP_SUMMARY) {
      const summary = [
        '### Checks for this change',
        labels.join(', ') || 'No build or audits selected.',
        ...(scope.look ? ['Only the look of the interface changed.'] : []),
        `Offline tests in ${scope.offline.length} files. Browser tests in ${scope.browser.length} files.`,
        ...(scope.offline.length ? ['Offline files', ...scope.offline.map(file => '- `' + file + '`')] : []),
        ...(scope.browser.length ? ['Browser files', ...scope.browser.map(spec => '- `' + spec.file + '`')] : [])
      ];
      fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n') + '\n');
    }
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `plan=${JSON.stringify(plan)}\n`);
  }
}
