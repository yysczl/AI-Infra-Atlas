import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { privateInterviewServer } from './scripts/interviews/local-server.mjs';

export default defineConfig(({ mode, command, isPreview }) => {
  const local = mode === 'interviews-local';
  if (local && (command !== 'serve' || isPreview)) throw new Error('私有面经模式只支持本机开发服务');
  return {
    plugins: [react(), ...(local ? [privateInterviewServer(fileURLToPath(new URL('.', import.meta.url)))] : [])],
    server: {
      host: local ? '127.0.0.1' : '0.0.0.0',
      ...(local ? { cors: false } : {}),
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
