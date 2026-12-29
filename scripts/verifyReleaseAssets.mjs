#!/usr/bin/env node

import { execFileSync } from 'node:child_process';
import { globSync } from 'node:fs';
import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CODE_NOTICES_FILE, FONT_NOTICES_FILE } from './thirdPartyNoticesPlugin.mjs';
import { libraryAssetFaults, libraryFiles } from './libraryAssets.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const requiredPaths = [
  'LICENSE',
  'NOTICE',
  'THIRD_PARTY_NOTICES.md',
  'TRADEMARKS.md',
  'LICENSES/RELATION-ORCHARD-BUNDLE.txt',
  'docs/design/babel-visual-relations-research.production-only-audit.html',
  'docs/design/visual-relations-current-lab.tsx',
  'docs/design/visual-relations-lab-cards.ts',
  'docs/design/visual-relations-current-lab.production-only-audit.r96.bundle.js',
  'docs/design/visual-relations-source-gallery.tsx',
  'docs/research/relation-orchard/index.md',
  'docs/research/relation-orchard/orchard.html',
  'docs/research/relation-orchard/orchard.js',
  'docs/research/relation-orchard/research.js',
  'docs/research/relation-orchard/orchard.css',
  'docs/research/relation-orchard/kit.css',
  'docs/research/relation-orchard/assets/mark.webp',
  'docs/research/relation-orchard/source-citations.css',
  'docs/research/relation-orchard/assets/source-figures/poole-dependent-case-low.png',
  'docs/research/relation-orchard/assets/source-figures/poole-keine-reconstruction-example-2.png',
  'docs/research/relation-orchard/assets/source-figures/parasitic-gap-tree.png',
  'docs/research/relation-orchard/assets/source-figures/assmann-et-al-focus-marking-example-49.png',
  'docs/research/relation-orchard/assets/relation-orchard-overview.png',
  'docs/research/relation-orchard/assets/babellogo.png',
  'docs/research/relation-orchard/assets/fonts/OFL-1.1.txt',
  'docs/research/relation-orchard/assets/fonts/crimson-pro-latin-400-normal.woff2',
  'docs/research/relation-orchard/assets/fonts/crimson-pro-latin-400-italic.woff2',
  'docs/research/relation-orchard/assets/fonts/crimson-pro-latin-700-normal.woff2',
  'docs/research/relation-orchard/assets/fonts/jetbrains-mono-latin-400-normal.woff2',
  'docs/research/relation-orchard/assets/fonts/quicksand-latin-400-normal.woff2',
  'docs/research/relation-orchard/assets/fonts/quicksand-latin-700-normal.woff2',
  'public/apple-touch-icon.png',
  'public/babellogo-320.webp',
  'public/babellogo.png',
  'public/browser-support.js',
  'public/favicon.png',
  'public/robots.txt',
  'public/share-card.jpg',
  'public/sitemap.xml',
];

const documentsToScan = [
  'README.md',
  ...globSync(['docs/*.md', 'docs/research/**/*.md'], { cwd: repoRoot }),
  'docs/play/index.html',
  'THIRD_PARTY_NOTICES.md',
  'docs/design/babel-visual-relations-research.production-only-audit.html',
  'docs/research/relation-orchard/orchard.html',
];

const isExternalOrRoute = (reference) => (
  reference === ''
  || reference.startsWith('#')
  || reference.startsWith('/')
  || /^[a-z][a-z0-9+.-]*:/i.test(reference)
);

const normalizeReference = (rawReference) => {
  const withoutTitle = rawReference.trim().replace(/^<|>$/g, '').split(/\s+["']/)[0];
  const withoutFragment = withoutTitle.split('#')[0].split('?')[0];
  return decodeURIComponent(withoutFragment);
};

const collectReferences = (contents, extension) => {
  const references = [];
  if (extension === '.md') {
    // Code samples aren't links. A linked image has two targets: the image and its destination.
    contents = contents.replace(/^```[^]*?^```.*$/gm, '').replace(/`[^`\n]*`/g, '');
    for (const match of contents.matchAll(/\]\(([^)]+)\)/g)) references.push(match[1]);
  }
  for (const [, attribute, value] of contents.matchAll(/\b(href|src|srcset)=["']([^"']+)["']/gi)) {
    if (attribute === 'srcset') {
      if (!value.startsWith('data:')) for (const src of value.split(',')) references.push(src.trim().split(/\s+/)[0]);
    } else references.push(value);
  }
  if (extension !== '.md') {
    const cssUrl = /\burl\(["']?([^)'"\s]+)["']?\)/gi;
    for (const match of contents.matchAll(cssUrl)) references.push(match[1]);
  }
  return references;
};

const missing = [];
if (!process.argv.includes('--dist-only')) {
  const { orchardResearchImages, orchardSourcePreviewPath } = await import('../docs/research/relation-orchard/source-research-images.ts');
  const sourcePreviewPaths = new Set(Object.values(orchardResearchImages)
    .flat()
    .map((image) => `docs/research/relation-orchard/${orchardSourcePreviewPath(image.path)}`));
  // The Orchard's scripts load the renderer from chunks whose names change with their contents.
  const orchardPath = 'docs/research/relation-orchard';
  const orchardScripts = [];
  for (const name of ['orchard.js', 'research.js']) {
    const source = await readFile(path.join(repoRoot, orchardPath, name), 'utf8').catch(() => '');
    orchardScripts.push(...[...source.matchAll(/["']\.\/(chunk-[\w-]+\.js|TreeVisualizer-[\w-]+\.js)["']/g)].map(match => `${orchardPath}/${match[1]}`));
  }
  for (const relativePath of [...requiredPaths, ...sourcePreviewPaths, ...new Set(orchardScripts)]) {
    try {
      await access(path.join(repoRoot, relativePath));
    } catch {
      missing.push(`${relativePath} (required release file)`);
    }
  }

  // CI omits large research screenshots. The sparse index still names each committed asset.
  const sparseImages = new Set(execFileSync('git', ['ls-files', '-t', '-z', 'docs/research/assets/'],
    { cwd: repoRoot, encoding: 'utf8' }).split('\0').filter(line => line.startsWith('S ')).map(line => line.slice(2)));

  for (const image of [...sparseImages]) sparseImages.add(path.dirname(image));

  for (const documentPath of documentsToScan) {
    const absoluteDocumentPath = path.join(repoRoot, documentPath);
    const contents = await readFile(absoluteDocumentPath, 'utf8');
    for (const rawReference of collectReferences(contents, path.extname(documentPath))) {
      if (rawReference.includes('{{') || rawReference.startsWith('data:')) continue;
      const reference = normalizeReference(rawReference);
      const pages = /^(?:https:\/\/francisronge\.github\.io)?\/SylvanBabel\/(.*)$/i.exec(reference);
      const github = /^https:\/\/github\.com\/francisronge\/SylvanBabel\/(?:blob|tree)\/main\/(.*)$/i.exec(reference);
      if (!pages && !github && isExternalOrRoute(reference)) continue;
      const target = pages ? path.resolve(repoRoot, 'docs', pages[1])
        : github ? path.resolve(repoRoot, github[1]) : path.resolve(path.dirname(absoluteDocumentPath), reference);
      if (sparseImages.has(path.relative(repoRoot, target))) continue;
      if (reference.endsWith('/') || (pages && !path.extname(target))) {
        const exists = await Promise.any(['.md', '/index.md', '/index.html'].map(suffix => access(target + suffix)))
          .then(() => true, () => false);
        if (exists) continue;
        if (pages) {
          missing.push(documentPath + ' -> ' + rawReference);
          continue;
        }
      }
      try {
        await access(target);
      } catch {
        missing.push(`${documentPath} -> ${rawReference}`);
      }
    }
  }
}

// A documentation change can check all local links without installing or building Babel.
if (process.argv.includes('--source-only')) {
  for (const failure of missing) console.error(failure);
  if (!missing.length) console.log(`Verified local links in ${documentsToScan.length} documents and required source assets.`);
  process.exit(missing.length ? 1 : 0);
}

// The app build (`npm run build`) must carry the notices for what it ships:
// every bundled font file is named in the OFL notice, and the code notice
// covers the packages every build bundles.
const distRoot = path.join(repoRoot, 'dist');
missing.push(...await libraryAssetFaults(repoRoot, distRoot));
const readDist = async (relativePath) => {
  try {
    return await readFile(path.join(distRoot, relativePath), 'utf8');
  } catch {
    missing.push(`dist/${relativePath} (run npm run build first)`);
    return null;
  }
};
const codeNotices = await readDist(CODE_NOTICES_FILE);
for (const name of ['react', 'react-dom', 'scheduler', 'd3-selection', 'd3-ease', 'lucide-react',
  'three', 'fflate', 'gifenc', 'mediabunny']) {
  if (codeNotices !== null && !new RegExp(`^${name}@`, 'm').test(codeNotices)) {
    missing.push(`dist/${CODE_NOTICES_FILE} -> ${name} (bundled package without a notice)`);
  }
}
const mediaVersion = codeNotices?.match(/^mediabunny@(\S+) /m)?.[1];
if (mediaVersion && !codeNotices.includes(`https://registry.npmjs.org/mediabunny/-/mediabunny-${mediaVersion}.tgz`)) {
  missing.push(`dist/${CODE_NOTICES_FILE} (missing Mediabunny source link for ${mediaVersion})`);
}
// Rollback and bug reports identify a deployment by its build stamp.
const builtPage = await readDist('index.html');
if (builtPage !== null && !/<meta name="babel-build" content="[^"+]+\+[0-9a-f]{7,}(?:\.dirty)?">/.test(builtPage)) {
  missing.push('dist/index.html (no <meta name="babel-build"> with a commit)');
}
// Every built stylesheet must arrive with the page. The tree view's import keeps
// a retry suffix that hides its chunk's CSS from Vite's preloading, so a stylesheet
// left to that chunk is built and never loaded. The development server cannot
// show this: it injects each module's styles itself.
if (builtPage !== null) {
  for (const file of await readdir(path.join(distRoot, 'assets')).catch(() => [])) {
    if (file.endsWith('.css') && !builtPage.includes(`/assets/${file}`)) {
      missing.push(`dist/assets/${file} (dist/index.html does not load this stylesheet; import it in index.tsx and publicApp/main.tsx)`);
    }
  }
}
const fontNotices = await readDist(FONT_NOTICES_FILE);
let distFontCount = 0;
if (fontNotices !== null) {
  const listed = new Set(fontNotices.split('\n').map(line => line.trim()));
  const assetFiles = await readdir(path.join(distRoot, 'assets'));
  for (const file of assetFiles.filter(name => /\.(?:woff2?|ttf|otf|eot)$/i.test(name))) {
    distFontCount += 1;
    if (!listed.has(`assets/${file}`)) missing.push(`dist/assets/${file} (font not named in dist/${FONT_NOTICES_FILE})`);
  }
  if (distFontCount === 0) missing.push('dist/assets has no font files; the font notice check saw nothing');
}

if (missing.length > 0) {
  console.error('Release asset verification failed:');
  for (const failure of missing) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Verified ${libraryFiles.length} built Library assets and notices for ${distFontCount} font files.`);
}
