import { join } from 'node:path';
import { buildSnapshot } from './snapshot.mjs';
import { loadTracker, localReading } from './source.mjs';

const loopbackHost = '127.0.0.1';

export function privateInterviewServer(root, { requireLocal }) {
  const tracker = join(root, 'interview-tracker');
  return {
    name: 'atlas-private-interviews',
    config(config) {
      if (config.server.host === loopbackHost) return { server: { cors: false } };
      if (requireLocal) throw new Error('私有面经模式只能绑定到 127.0.0.1');
    },
    configureServer(server) {
      if (server.config.server.host !== loopbackHost) return;
      const files = buildSnapshot(localReading(loadTracker(tracker)), join(tracker, 'data'), { isPublic: false });
      const prefix = `${server.config.base}interviews/`;
      server.middlewares.use((request, response, next) => {
        const path = request.url.split('?')[0];
        if (!path.startsWith(prefix)) return next();
        response.setHeader('Cache-Control', 'no-store');
        response.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
        response.setHeader('X-Content-Type-Options', 'nosniff');
        const expectedHost = `${loopbackHost}:${server.httpServer?.address()?.port}`;
        if (request.socket.remoteAddress !== loopbackHost || request.headers.host !== expectedHost
          || (request.headers.origin && request.headers.origin !== `http://${expectedHost}`)
          || (request.headers['sec-fetch-site'] && !['none', 'same-origin'].includes(request.headers['sec-fetch-site']))) {
          response.statusCode = 403;
          return response.end();
        }
        const file = files.get(path.slice(prefix.length));
        if (!file || !['GET', 'HEAD'].includes(request.method)) {
          response.statusCode = file ? 405 : 404;
          return response.end();
        }
        const extension = path.split('.').at(-1);
        const type = extension === 'json' ? 'application/json; charset=utf-8'
          : `image/${extension === 'jpg' ? 'jpeg' : extension}`;
        response.setHeader('Content-Type', type);
        response.end(request.method === 'HEAD' ? undefined : file);
      });
    },
  };
}
