import { defineConfig, normalizePath } from 'vite';
import react from '@vitejs/plugin-react';
import { relative } from 'node:path';
import { generate } from './scripts/interviews.mjs';

function interviewSnapshot() {
  let root;
  return {
    name: 'atlas-interview-snapshot',
    configResolved(config) {
      root = config.root;
    },
    buildStart() {
      generate(root);
    },
    configureServer(server) {
      const input = /^interview-tracker\/(?:config\/taxonomy\.json|data\/(?:(?:interviews|jobs|sources|post-originals|job-originals)\.jsonl|media\/[a-f0-9]{64}\.\w+))$/;
      let timer;
      server.watcher.on('all', (_event, file) => {
        if (!input.test(normalizePath(relative(root, file)))) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          try {
            if (generate(root).changed) server.ws.send({ type: 'full-reload' });
          } catch (error) {
            server.config.logger.error(`面经更新失败：${error.message}`);
          }
        }, 150);
      });
      server.httpServer?.once('close', () => clearTimeout(timer));
    },
  };
}

export default defineConfig({
  plugins: [react(), interviewSnapshot()],
  server: {
    host: '127.0.0.1',
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/interview-tracker/**', '**/.interviews-build/**', '**/artifacts/**'],
    },
    watch: {
      ignored: ['**/.interviews-build/**', '**/artifacts/**'],
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          markdown: ['react-markdown', 'remark-gfm'],
        },
      },
    },
  },
});
