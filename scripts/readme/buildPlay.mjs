/**
 * Builds docs/play: public Babel as a static page on the project's site, which
 * the README's pictures open. It has no server, so doors.js answers the
 * sentences of the finished trees it carries and leads each picture to its
 * place. Run `npm run readme:play` after a change to the app that the README
 * should show.
 */
import { execFileSync } from 'node:child_process';
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../../', import.meta.url);
const out = new URL('docs/play/', root);
const base = '/SylvanBabel/play/';
execFileSync('npx', ['--no-install', 'vite', 'build', `--base=${base}`, '--outDir', fileURLToPath(out), '--emptyOutDir'],
  { cwd: root, env: { ...process.env, BABEL_APP: 'public' }, stdio: 'ignore' });

// The app fetches these from the site's root, which the project's site does not own.
const ROOTED = /(["'`])\/(library\/|farmer-tree\.json|babellogo-320\.webp)/g;
const WAITING = 'Type a sentence below to begin its derivation.';
// doors.js answers locally, so the hosted app's retention notice would be inaccurate here.
const HOSTED_NOTICE = 'Babel keeps sentences permanently for research and may publish them.';
const DEMO_NOTICE = 'This demo uses saved examples. What you type stays in your browser.';
let moved = 0;
let reworded = 0;
let notices = 0;
for (const name of (await readdir(new URL('assets/', out))).filter(file => file.endsWith('.js'))) {
  const file = new URL(`assets/${name}`, out);
  const source = await readFile(file, 'utf8');
  const placed = source
    .replace(ROOTED, (_, quote, path) => { moved++; return quote + base + path; })
    .replaceAll(HOSTED_NOTICE, () => { notices++; return DEMO_NOTICE; })
    .replaceAll(WAITING, () => { reworded++; return 'Type the sentence below to begin its derivation.'; });
  if (placed !== source) await writeFile(file, placed);
}
if (moved < 11 || reworded < 1) throw new Error(`The build no longer matches: ${moved} addresses and ${reworded} lines moved.`);
if (!notices) throw new Error('The hosted privacy notice changed. Check the demo wording before publishing.');

const page = new URL('index.html', out);
const doors = await readFile(new URL('doors.js', import.meta.url), 'utf8');
const html = (await readFile(page, 'utf8'))
  .replace('content="index,follow"', 'content="noindex,follow"')
  .replace('<div id="root"></div>', () => `<div id="root"></div>\n    <script>\n${doors}    </script>`);
if (!html.includes('noindex,follow') || !html.includes(doors)) throw new Error('index.html no longer has the places this build fills.');
await writeFile(page, html);
for (const file of ['robots.txt', 'sitemap.xml', 'share-card.jpg']) await rm(new URL(file, out), { force: true });
console.log(`docs/play: ${moved} addresses moved under ${base}`);
