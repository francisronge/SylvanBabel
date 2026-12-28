import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

import { createDevParseMiddleware } from './server/devParseMiddleware.js';
import { parseCsvEnv } from './server/parseHttpPolicy.js';
import { buildVersionPlugin } from './scripts/buildVersionPlugin.mjs';
import { thirdPartyNoticesPlugins } from './scripts/thirdPartyNoticesPlugin.mjs';

const secureParseApiPlugin = (mode: string): Plugin => {
  const env = loadEnv(mode, '.', '');

  return {
    name: 'secure-parse-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use(createDevParseMiddleware({ env }));
    }
  };
};

// Keep Rollup's generated module path and export mapping. A failed dynamic
// import is cached by URL, so only the tree loader can request a fresh one.
const treeViewRetryPlugin = (): Plugin => ({
  name: 'babel-tree-view-retry',
  apply: 'build',
  renderDynamicImport({ moduleId, targetModuleId }) {
    if (moduleId.endsWith('/components/LazyTreeVisualizer.tsx')
      && targetModuleId?.endsWith('/components/AsyncTreeVisualizer.tsx')) {
      return { left: 'import(', right: ' + (import.meta.babelTreeRetry || ""))' };
    }
  }
});

export default defineConfig(({ mode }) => {
  const notices = thirdPartyNoticesPlugins({ root: __dirname });
  return {
    server: {
      port: 5177,
      strictPort: true,
      host: '127.0.0.1',
      allowedHosts: (() => {
        const env = loadEnv(mode, '.', '');
        const hosts = parseCsvEnv(env.BABEL_DEV_ALLOWED_HOSTS);
        return hosts.length > 0 ? hosts : undefined;
      })()
    },
    plugins: [react(), secureParseApiPlugin(mode), treeViewRetryPlugin(), buildVersionPlugin({ root: __dirname }), notices.plugin],
    worker: {
      plugins: () => [notices.workerPlugin]
    }
  };
});
