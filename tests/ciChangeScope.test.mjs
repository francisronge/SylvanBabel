import assert from 'node:assert/strict';
import fs, { readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test, { describe, it } from 'node:test';
import { execFileSync } from 'node:child_process';
import { browserReach, browserSpecsFor, changeScope, ciPlan, replaySurface, replayCommandInputs, REPLAY_ENTRY_POINTS } from '../scripts/ciChangeScope.mjs';
import { BROWSER_SPECS } from '../scripts/browserSuites.mjs';
import { importClosure, isTypeOnlyImport } from '../scripts/importGraph.mjs';
import { onlyLookChanged } from '../scripts/lookChange.mjs';

// The Replay half of a scope; the browser half has its own tests below.
const replayScope = files => changeScope(files).replayFiles;

describe('CI change scope', () => {
  const surface = replaySurface();

  it('does not follow type-only imports, which run no code', () => {
    for (const statement of ["import type { A } from './a'", "import type * as ns from './a'", "import type A from './a'",
      "export type { A } from './a'", "import { type A, type B } from './a'", "export { type A } from './a'", "import {\n  type A,\n} from './a'"]) {
      assert.equal(isTypeOnlyImport(statement), true, statement);
    }
    for (const statement of ["import { A } from './a'", "import { type A, b } from './a'", "import A, { type B } from './a'",
      "import * as ns from './a'", "export * from './a'", "export { A } from './a'", "import { type } from './a'", "import './a'"]) {
      assert.equal(isTypeOnlyImport(statement), false, statement);
    }
    // TypeScript erases these imports only while tsconfig keeps its default
    // module syntax; verbatimModuleSyntax or preserveValueImports would keep
    // `import { type A } from './a'` as a side-effect import of './a'.
    const { compilerOptions } = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8'));
    assert.equal(compilerOptions.verbatimModuleSyntax, undefined);
    assert.equal(compilerOptions.preserveValueImports, undefined);
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'import-graph-'));
    try {
      fs.writeFileSync(path.join(root, 'entry.ts'), "import type { A } from './typeOnly.ts';\nimport { type B } from './inlineTypeOnly.ts';\nimport { type C, d } from './mixed.ts';\nimport { e } from './value.ts';\nexport type { F } from './reexportedType.ts';\n");
      for (const file of ['typeOnly', 'inlineTypeOnly', 'mixed', 'value', 'reexportedType']) fs.writeFileSync(path.join(root, `${file}.ts`), 'export {};\n');
      assert.deepEqual([...importClosure(['entry.ts'], root)].sort(), ['entry.ts', 'inlineTypeOnly.ts', 'mixed.ts', 'reexportedType.ts', 'typeOnly.ts', 'value.ts']);
      assert.deepEqual([...importClosure(['entry.ts'], root, { runtimeOnly: true })].sort(), ['entry.ts', 'mixed.ts', 'value.ts']);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
    // The parse contract and the Replay plan types hold no code; the Replay
    // checks reach them through type-only imports alone, so a change there
    // is covered by typecheck and the offline tests, not by the Replay jobs.
    for (const file of ['types.ts', 'replay/types.ts', 'relationLinks.ts']) {
      assert.ok(!importClosure(REPLAY_ENTRY_POINTS, '.', { runtimeOnly: true }).has(file), `${file} is reached only through type-only imports`);
      assert.ok(importClosure(REPLAY_ENTRY_POINTS, '.').has(file), `${file} is reached when type-only imports count`);
      assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /^export\s+(?:const|let|var|function|class|enum|default|async)\b/m, `${file} holds no code`);
    }
    assert.deepEqual(replayScope(['types.ts', 'publicApp/PublicApp.tsx']), []);
  });

  it('follows the Replay checks into the engine, renderer and their workers', () => {
    for (const file of ['replay/replayCompiler.ts', 'replay/replay.worker.ts', 'replay/plaqueLayout.worker.ts',
      'components/TreeVisualizer.tsx', 'components/renderer/relation-visuals.css', 'styles.css',
      'server/babelParser/spellout.js', 'tests/helpers/motionExceptions.mjs', 'replay/stageCamera.ts']) {
      assert.ok(surface.has(file), `${file} is read by a Replay check`);
    }
  });

  it('counts only the test helpers the Replay checks import or name on their command lines', () => {
    // Imported by the audits, named by verify:replay-offline, or the comparison's exception list.
    for (const file of ['tests/helpers/visualRules.mjs', 'tests/helpers/cameraInvariants.mjs', 'tests/helpers/layoutSnapshot.mjs',
      'tests/helpers/findings.mjs', 'tests/helpers/visualFrames.mjs', 'tests/helpers/cameraTrace.mjs', 'tests/helpers/replayInvariantCorpus.mjs',
      'tests/helpers/visualExceptions.mjs', 'tests/helpers/cameraExceptions.mjs', 'tests/helpers/motionExceptions.mjs',
      'tests/helpers/browserVisualExceptions.mjs', 'scripts/visualAudit/geometry.mjs']) {
      assert.equal(changeScope([file]).replay, true, `${file} is read by a Replay check`);
    }
    assert.ok(replayCommandInputs().has('tests/helpers/visualExceptions.mjs'), 'verify:replay-offline names its exception list');
    assert.ok(replayCommandInputs().has('fixtures/replay-snapshots/fixture-layout.json'), 'verify:replay-offline names the layout fingerprint');
    // Read by offline tests only (tests/uiContrast.test.mjs), never by a Replay check.
    assert.deepEqual(replayScope(['tests/helpers/uiContrastPairs.mjs']), []);
    assert.equal(changeScope(['tests/helpers/spelloutPayload.mjs', 'tests/helpers/browserTreeBank.mjs']).replay, false);
  });

  it('keeps every helper a Replay check spells out, however the check loads it', () => {
    // A check that names a helper in a string (an import, a dynamic import, a
    // root-relative module name or a command argument) reads it; the import
    // graph must have followed each such name, whatever form it took.
    const named = new Set();
    for (const file of surface) {
      if (!/\.(?:mjs|cjs|js|ts|tsx)$/.test(file)) continue;
      for (const match of fs.readFileSync(file, 'utf8').matchAll(/['"`][\w./-]*?helpers\/([\w-]+\.mjs)['"`]/g)) named.add(`tests/helpers/${match[1]}`);
    }
    for (const input of replayCommandInputs()) if (input.startsWith('tests/helpers/')) named.add(input);
    assert.ok(named.size >= 10, `the Replay checks name helpers: ${[...named].join(', ')}`);
    for (const file of named) assert.ok(surface.has(file), `${file} is named by a Replay check but left out of its scope`);
  });

  it('leaves out the app screens the Replay checks never load', () => {
    for (const file of ['index.tsx', 'components/TreeBankView.tsx',
      'components/FailurePanel.tsx', 'hooks/useTreeBank.ts', 'services/parseService.ts']) {
      assert.ok(!surface.has(file), `${file} is outside the Replay checks`);
    }
  });

  it('names entry points that exist', () => {
    for (const file of REPLAY_ENTRY_POINTS) assert.ok(fs.existsSync(file), file);
  });

  it('keeps content and CI edits outside Replay and includes mixed renderer changes', () => {
    assert.deepEqual(replayScope(['ROADMAP.md', 'docs/verification.md']), []);
    assert.deepEqual(replayScope(['publicApp/PublicApp.tsx']), []);
    assert.equal(changeScope(['publicApp/PublicApp.tsx', 'replay/stageCamera.ts']).replay, true);
    assert.equal(changeScope(['fixtures/normalized/mia-laughed.json']).replay, true);
    assert.equal(changeScope(['package-lock.json']).replay, true);
    assert.equal(changeScope(['.github/workflows/ci.yml']).replay, false);
  });

  it('leaves the research screenshots out of every CI checkout', () => {
    for (const workflow of fs.readdirSync('.github/workflows').filter(name => name.endsWith('.yml'))) {
      const steps = fs.readFileSync(`.github/workflows/${workflow}`, 'utf8').split(/\n(?=\s+- (?:name|uses):)/);
      for (const step of steps.filter(step => step.includes('uses: actions/checkout@'))) {
        assert.match(step, /sparse-checkout: \|\n\s+\/\*\n\s+!\/docs\/research\/assets\/\n\s+sparse-checkout-cone-mode: false/, `${workflow}: ${step.trim().split('\n')[0]}`);
      }
    }
  });

  it('restores the browser caches the nightly browser run saves, under the same keys', () => {
    // renderer-performance.yml has no nightly run of its own, so the caches it
    // restores are the ones browser-verification.yml saves from main. The paths
    // and keys must stay identical, and the performance job must only restore:
    // a partial cache it saved under these keys would shadow main's complete
    // one for the pull request's browser shards.
    const cacheSteps = workflow => [...fs.readFileSync(`.github/workflows/${workflow}`, 'utf8').matchAll(/uses: (actions\/cache(?:\/restore|\/save)?)@[^\n]*\n\s+with:\n\s+path: ([^\n]+)\n\s+key: ([^\n]+)/g)]
      .map(([, action, cachePath, key]) => ({ action, path: cachePath, key }));
    const saved = cacheSteps('browser-verification.yml').filter(step => step.action !== 'actions/cache/save');
    const restored = cacheSteps('renderer-performance.yml');
    assert.equal(restored.length, 2, 'the performance job restores the browser downloads and the system packages');
    for (const step of restored) {
      assert.equal(step.action, 'actions/cache/restore');
      assert.ok(saved.some(other => other.path === step.path && other.key === step.key), `browser-verification.yml saves ${step.path} under ${step.key}`);
    }
  });

  it('checks published links without a build, offline suite or browser', () => {
    for (const file of ['README.md', 'docs/setup.md', 'docs/research/relation-orchard/index.md',
      'docs/play/index.html', 'docs/play/assets/demo.js', 'public/robots.txt', 'removed\tdocs/old.md']) {
      const plan = ciPlan(changeScope([file]));
      assert.equal(plan.links, true, file);
      assert.deepEqual(plan.required, [], file);
    }
    const spec = changeScope(['docs/design/visual-relations-tier2-shape-dispatch-spec.md']);
    assert.deepEqual(spec.offline, ['tests/tier2PrimitiveRecipes.test.mjs']);
    assert.equal(spec.replay, false);
  });

  it('follows the batch runner into its child processes without selecting unrelated suites', () => {
    for (const file of ['scripts/runBabelBatch.mjs', 'scripts/runBackgroundQualification.mjs', 'contractQualification/apiRun.js']) {
      const scope = changeScope([file]);
      assert.deepEqual(ciPlan(scope).required, ['offline-tests'], file);
      assert.ok(scope.offline.includes('tests/runBabelBatch.test.mjs'));
      assert.ok(!scope.offline.includes('tests/replayInvariants.test.mjs'));
    }
    const single = ciPlan(changeScope(['tests/runBabelBatch.test.mjs']));
    assert.deepEqual(single.offline.map(job => job.files), [['tests/runBabelBatch.test.mjs']]);
  });

  it('selects separate contracts, renderer checks and browser work by their inputs', () => {
    const parser = changeScope(['server/babelParser/derivationCompiler.js']);
    assert.ok(parser.checks.parse && parser.offline.includes('tests/parseContractVerifier.test.mjs'));
    // Browser fixture builders normalize real stages, but no browser executes the contract CLI.
    assert.ok(parser.browser.some(spec => spec.file === 'publicLaunch.test.mjs'));
    assert.equal(changeScope(['scripts/verifyParseContract.mjs']).browser.length, 0);
    const screen = changeScope(['publicApp/PublicApp.tsx']);
    assert.ok(screen.checks.typecheck && screen.checks.build);
    assert.ok(screen.offline.includes('tests/publicApp.test.mjs'));
    assert.equal(screen.replay, false);
    const drawing = changeScope(['README.md', 'components/TreeVisualizer.tsx']);
    assert.ok(drawing.geometry && drawing.motion && drawing.performance && drawing.visual && drawing.links);
    assert.ok(drawing.browser.some(spec => spec.owner === 'renderer'));
    const exceptions = changeScope(['tests/helpers/visualExceptions.mjs']);
    assert.ok(exceptions.geometry && exceptions.checks.exceptions);
    assert.ok(!exceptions.motion && !exceptions.performance);
    const timing = changeScope(['scripts/rendererPerformanceBudget.mjs']);
    assert.ok(timing.performance && !timing.motion && !timing.geometry);
  });

  it('runs everything when the file list cannot be trusted', () => {
    assert.equal(changeScope([]).replay, true);
    assert.equal(changeScope([]).browser, BROWSER_SPECS);
    assert.equal(changeScope(Array.from({ length: 3000 }, (_, index) => `docs/${index}.md`)).full, true);
  });
});

describe('browser specs a change needs', () => {
  const changed = (...lines) => browserSpecsFor(lines.map(line => {
    const [status, file] = line.includes('\t') ? line.split('\t') : ['modified', line];
    return { status, file };
  })).map(spec => spec.file);
  const all = BROWSER_SPECS.map(spec => spec.file);
  const onMac = files => files.filter(file => BROWSER_SPECS.find(spec => spec.file === file).runner === 'macos');
  const library = all.filter(file => file.startsWith('library'));

  it('starts no browser for a file no browser loads', () => {
    for (const file of ['server/index.js', 'server/parseAllowance.js', 'api/parse.js', 'docs/verification.md', 'README.md', 'PRIVACY.md', 'tests/parseApi.test.mjs',
      'tests/helpers/visualExceptions.mjs', 'fixtures/replay-snapshots/fixture-layout.json', 'relationLinks.ts', 'contractQualification/index.json']) {
      assert.deepEqual(changed(file), [], file);
    }
  });

  it('runs every Library spec for the Library, and no renderer spec', () => {
    const specs = changed('components/library/scene/hand.ts');
    assert.deepEqual(library.filter(file => !specs.includes(file)), []);
    assert.ok(!specs.includes('trajectoryLabelClearance.test.mjs'));
    assert.ok(specs.includes('publicLaunch.test.mjs'));
  });

  it('runs the renderer specs for the renderer, and only the Library specs that look at a drawn tree', () => {
    for (const file of ['replay/replayCompiler.ts', 'components/TreeVisualizer.tsx', 'components/renderer/trajectoryRefinements.ts', 'components/renderer/relation-visuals.css']) {
      const specs = changed(file);
      const drawing = BROWSER_SPECS.filter(spec => spec.owner === 'renderer' && browserReach(spec).files.has('components/TreeVisualizer.tsx'));
      assert.ok(drawing.length > 5 && drawing.every(spec => specs.includes(spec.file)), file);
      assert.deepEqual(onMac(specs), BROWSER_SPECS.filter(spec => spec.runner === 'macos' && spec.tree !== false).map(spec => spec.file), file);
    }
  });

  it('runs the app specs on Linux alone for the app around the Library', () => {
    for (const [file, spec] of [['publicApp/PublicApp.tsx', 'publicLaunch.test.mjs'], ['services/pendingParses.ts', 'publicParses.test.mjs']]) {
      const specs = changed(file);
      assert.ok(specs.includes(spec), file);
      assert.deepEqual(onMac(specs), [], file);
    }
  });

  it('runs the specs that name a changed fixture or script, however they spell it', () => {
    assert.deepEqual(changed('fixtures/movement/displayed-endpoints.json'), ['movementEndpointAttachment.test.mjs', 'reviewCompatibility.test.mjs']);
    // Read as 'fixtures/showcase/' + name.
    assert.ok(changed('fixtures/showcase/agreement-and-case.json').includes('libraryCatalogue.test.mjs'));
    // Run by its file name alone.
    assert.ok(changed('scripts/captureReplayArtifact.mjs').includes('captureHarness.test.mjs'));
    assert.deepEqual(changed('tests/browser/libraryRooms.test.mjs'), ['libraryRooms.test.mjs']);
    assert.ok(changed('public/library/hair.webp').includes('libraryRooms.test.mjs'));
  });

  it('runs every spec for shared tooling and unknown inputs', () => {
    for (const file of ['package-lock.json', 'vite.config.ts', 'scripts/browserSuites.mjs', 'components/unheardOf.ts', 'somewhere/new.txt']) {
      assert.deepEqual(changed('README.md', file), all, file);
    }
  });

  it('runs only specs that consume a shared Library helper', () => {
    const specs = changed('tests/helpers/libraryBrowser.mjs');
    assert.ok(specs.includes('libraryRooms.test.mjs'));
    assert.ok(!specs.includes('trajectoryLabelClearance.test.mjs'));
  });

  it('needs no browser for a deleted module, whose importers are changed too', () => {
    assert.deepEqual(changed('removed\tcomponents/gone.ts'), []);
    assert.deepEqual(changed('removed\tcomponents/gone.css'), all);
  });
});

describe('a change of look', () => {
  const button = 'components/workspace/SentenceForm.tsx', home = 'components/workspace/WorkspaceStates.tsx';
  const read = file => fs.readFileSync(file, 'utf8');
  const plan = (files, before) => ciPlan(changeScope(files, { before: file => before[file] ?? null }));
  const was = {
    [button]: read(button).replace('from-emerald-800 to-emerald-700', 'from-rose-800 to-rose-700'),
    [home]: read(home).replace('text-4xl md:text-[44px] serif mb-4', 'text-2xl mono mb-3').replace('>Genesis<', '>Awaiting Structural Genesis<')
  };

  it('merges without a single check', () => {
    for (const file of [button, home]) {
      assert.notEqual(was[file], read(file));
      assert.deepEqual(plan([file], was).required, [], file);
    }
    assert.deepEqual(plan([button, home, 'tests/browser/publicLaunch.test.mjs', 'README.md'], was).required, []);
    const css = read('styles.css');
    assert.deepEqual(plan(['styles.css'], { 'styles.css': css.replace('#064e3b 0%', '#111111 0%') }).required, []);
  });

  it('keeps every check when anything else changes with it, or its earlier version is unknown', () => {
    const everything = plan([button], {}).required;
    assert.ok(everything.includes('browser') && everything.includes('contract'));
    assert.ok(plan([button, 'publicApp/PublicApp.tsx'], was).required.includes('browser'));
    assert.ok(plan([button, 'tests/helpers/visualExceptions.mjs'], was).required.includes('replay-offline'));
    assert.ok(plan(['added\t' + button], was).required.includes('browser'));
    assert.ok(plan(['styles.css'], { 'styles.css': read('styles.css').replace('gap: 12px', 'gap: 13px') }).required.includes('browser'));
    assert.deepEqual(plan(['tests/browser/publicLaunch.test.mjs'], { }).required, ['browser']);
  });

  it('is told apart from a change in what the interface does', () => {
    const box = classes => `<b className="${classes}">Save</b>`;
    const same = (a, b, { file = button, ...options } = {}) => onlyLookChanged(file, a, b, { classes: ['moss-gradient'], ...options });
    for (const [a, b] of [['p-2 text-white m-1', 'p-2 text-emerald-50/85 m-1'], ['moss-gradient p-2', 'bg-gradient-to-br from-emerald-800 to-emerald-700 p-2'],
      ['p-2', 'p-3 md:gap-3'], ['text-2xl mono', 'text-4xl serif leading-none'], ['max-w-lg', 'max-w-sm [@media(max-height:560px)]:max-w-lg']]) {
      assert.ok(same(box(a), box(b)), `${a} -> ${b}`);
    }
    assert.ok(same('<b>Save</b>', '<b>Keep</b>'));
    for (const [a, b] of [['p-2', 'p-2 hidden'], ['p-2', 'p-2 pointer-events-none'], ['z-10', 'z-50'], ['relative', 'absolute'], ['opacity-50', 'opacity-0'], ['p-2', 'p-2 invisible']]) {
      assert.ok(!same(box(a), box(b)), `${a} -> ${b}`);
    }
    for (const [a, b] of [["a ? 'text-white' : ''", "!a ? 'text-white' : ''"], ['<b onClick={save}>Save</b>', '<b onClick={drop}>Save</b>'], ['x => a && <b/>', 'x => b && <b/>'],
      ['if (a > b && c < d) e()', 'if (a > f && c < d) e()'], ['<b>{name}</b>', '<b>{id}</b>'], ['<b aria-label="Save">x</b>', '<b aria-label="Drop">x</b>']]) assert.ok(!same(a, b), `${a} -> ${b}`);
    for (const file of ['components/library/Share.tsx', 'components/TreeVisualizer.tsx', 'components/annotations/Lens.tsx', 'services/pendingParses.ts']) {
      assert.ok(!same(box('text-white'), box('text-black'), { file }), file);
    }
    assert.ok(same(box('text-white'), box('text-black'), { coloursOnly: true }) && !same(box('p-2'), box('p-3'), { coloursOnly: true }));
  });
});

// A sharded CI check is judged as one run, so its shards and the job that merges
// them must run one Node.js release. The corpus comparison refuses shards whose
// harness (Node.js version included) differs, and runner images cache different
// Node.js 24 releases while a new image rolls out (run 41217284184: shard 2 ran
// 24.22.0, shard 1 and the merge 24.22.1). The scope job resolves the release
// once and every sharded or merging job installs exactly that one.
const workflow = readFileSync(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');
const jobs = new Map(workflow.slice(workflow.indexOf('\njobs:\n')).split(/\n(?=  [a-z][a-z-]*:\n)/).slice(1)
  .map(block => [/^ {2}([a-z][a-z-]*):/.exec(block)[1], block]));
const needs = block => {
  const value = /\n {4}needs: (.+)\n/.exec(block)?.[1] ?? '';
  return value.replace(/^\[|\]$/g, '').split(',').map(name => name.trim()).filter(Boolean);
};
const sharded = [...jobs].filter(([, block]) => /--shard |--merge /.test(block)).map(([name]) => name).sort();
const RESOLVED = '${{ needs.scope.outputs.node-version }}';

test('every sharded or merging CI job runs the one Node.js release the scope job resolves', () => {
  const scope = jobs.get('scope') ?? '';
  assert.match(scope, /\n {6}node-version: \$\{\{ steps\.node\.outputs\.node-version \}\}\n/, 'scope publishes the release it resolved');
  assert.match(scope, /\n {8}id: node\n[\s\S]*?\n {10}node-version: 24\.x\n {10}check-latest: true\n/, 'scope resolves the newest Node.js 24 once');
  assert.ok(sharded.length);
  for (const name of sharded) {
    const block = jobs.get(name);
    assert(needs(block).includes('scope'), `${name} needs scope`);
    const versions = [...block.matchAll(/node-version: (.+)/g)].map(match => match[1].trim());
    assert.deepEqual(versions, [RESOLVED], `${name} installs the resolved release, not a range`);
  }
});

test('the full plan partitions the discovered offline suite exactly once', () => {
  const plan = ciPlan(changeScope([]));
  const discovered = fs.globSync('tests/*.test.mjs').sort();
  assert.deepEqual(plan.offline.flatMap(job => job.files).sort(), discovered);
  assert.ok(plan.offline.every(job => job.files.length));
  assert.deepEqual(plan.required.sort(), needs(jobs.get('verify')).filter(id => id !== 'scope').sort());
});

test('the merge check accepts unrelated skips but rejects a missing, skipped or failed selected job', () => {
  const script = jobs.get('verify').split("node <<'JS'")[1].split('\n          JS')[0];
  const verdict = (plan, results) => execFileSync(process.execPath, ['-e', script], {
    stdio: 'pipe', env: { RESULTS: JSON.stringify({ scope: { result: 'success', outputs: { plan: JSON.stringify(plan) } }, ...results }) }
  });
  const doc = ciPlan(changeScope(['docs/research/relation-orchard/index.md']));
  verdict(doc, { performance: { result: 'skipped' } });
  assert.throws(() => verdict(doc, { scope: { result: 'failure' } }));
  const plan = ciPlan(changeScope(['components/TreeVisualizer.tsx']));
  const success = Object.fromEntries(plan.required.map(job => [job, { result: 'success' }]));
  verdict(plan, success);
  for (const result of ['skipped', 'failure', 'cancelled', undefined]) {
    assert.throws(() => verdict(plan, { ...success, performance: { result } }));
  }
});

test('each Replay shard matrix, its job name, its shard flag and its merge agree on one shard count', () => {
  for (const [shardJob, mergeJob] of [['replay-offline-shard', 'replay-offline'], ['corpus-motion-shard', 'corpus-motion']]) {
    const block = jobs.get(shardJob), merge = jobs.get(mergeJob);
    const matrix = JSON.parse(/\n {8}shard: (\[[\d, ]+\])\n/.exec(block)?.[1] ?? 'null');
    const total = matrix?.length;
    assert.deepEqual(matrix, Array.from({ length: total }, (_, index) => index + 1), `${shardJob} lists shards 1..N`);
    assert.match(block, new RegExp(`\\n {4}name: .*\\(\\$\\{\\{ matrix\\.shard \\}\\}/${total}\\)\\n`), `${shardJob} names ${total} shards`);
    assert.match(block, new RegExp(`--shard \\$\\{\\{ matrix\\.shard \\}\\}/${total} `), `${shardJob} runs shard I/${total}`);
    const merged = [...merge.matchAll(/--merge "[^"]*-(\d+)\.json"/g)].map(match => Number(match[1]));
    assert.deepEqual(merged, matrix, `${mergeJob} merges every shard once`);
  }
});
