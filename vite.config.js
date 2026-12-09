import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { privateInterviewServer } from './scripts/interviews/local-server.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ mode, command, isPreview }) => {
  const requireLocal = mode === 'interviews-local';
  const devServer = command === 'serve' && !isPreview;
  if (requireLocal && !devServer) throw new Error('私有面经模式只支持本机开发服务');
  const local = requireLocal || (devServer && mode === 'development'
    && existsSync(join(root, 'interview-tracker/data/post-originals.jsonl')));
  return {
    plugins: [react(), ...(local ? [privateInterviewServer(root, { requireLocal })] : [])],
    server: {
      host: local ? '127.0.0.1' : '0.0.0.0',
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/interview-tracker/**', '**/.interviews-build/**', '**/artifacts/**'],
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'markdown': ['react-markdown', 'remark-gfm'],
          },
        },
      },
    },
  };
});
