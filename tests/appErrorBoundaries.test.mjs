import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { findButton, findElement, installMinimalDom, invoke } from './helpers/minimalDom.mjs';

// The browser shell has one entry now. Keep this focused test on the root
// boundary's user-visible restart path without loading provider or Replay code.
const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('..', import.meta.url));
const entry = `
  export { default as RootErrorBoundary } from './components/RootErrorBoundary.tsx';
`;
const compiled = await build({
  stdin: { contents: entry, resolveDir: root, loader: 'tsx' },
  bundle: true, write: false, platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' },
  plugins: [{ name: 'boundary-test-dependencies', setup(builder) {
    builder.onResolve({ filter: /^[^./]/ }, ({ path: specifier }) => ({
      path: import.meta.resolve(specifier), external: true
    }));
  } }]
});
const { default: React } = await import('react');
const { createRoot } = await import('react-dom/client');
const { RootErrorBoundary } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled.outputFiles[0].text).toString('base64')}`
);
const container = installMinimalDom();
const act = callback => React.act(async () => { await callback(); });
const alert = () => findElement(container, element => element.getAttribute('role') === 'alert');

test('a failure above the browser workspace replaces the page with a restart notice', async t => {
  t.mock.method(console, 'error', () => {});
  let fail = true;
  const Workspace = () => {
    if (fail) throw new Error('Simulated app failure');
    return React.createElement('p', { 'data-view': 'restarted' }, 'Babel');
  };
  const reactRoot = createRoot(container);
  await act(() => reactRoot.render(React.createElement(RootErrorBoundary, null, React.createElement(Workspace))));
  assert.equal(alert()?.textContent, 'Babel stopped displaying.');
  assert.match(container.textContent, /Your saved trees are unchanged in this browser\./);
  assert.match(container.textContent, /Simulated app failure/);

  fail = false;
  await act(() => invoke(findButton(container, 'Restart Babel'), 'onClick'));
  assert.equal(alert(), null);
  assert(findElement(container, element => element.getAttribute('data-view') === 'restarted'));
  await act(() => reactRoot.unmount());
});
