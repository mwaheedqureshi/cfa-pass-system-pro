import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { readFile, stat, lstat } from 'node:fs/promises';
import path from 'node:path';
const privateMocksDevPlugin = {
  name: 'private-mocks-dev-only',
  configureServer(server: {
    middlewares: {
      use: (
        route: string,
        handler: (
          request: unknown,
          response: {
            statusCode: number;
            setHeader: (name: string, value: string) => void;
            end: (body: string) => void;
          },
        ) => void,
      ) => void;
    };
  }) {
    server.middlewares.use(
      '/__private_mocks/library',
      async (_request, response) => {
        try {
          const data = await readFile(
            path.resolve('.local-research/mock-exams/data/mock-library.json'),
            'utf8',
          );
          response.setHeader('Content-Type', 'application/json; charset=utf-8');
          response.setHeader('Cache-Control', 'no-store');
          response.end(data);
        } catch {
          response.statusCode = 404;
          response.end(
            JSON.stringify({ error: 'Private mock library not installed.' }),
          );
        }
      },
    );
  },
};
const localExam: Plugin = {
  name: 'local-exam',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (req.url !== '/__exam_local') return next();
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      const host = req.headers.host;
      if (
        !host ||
        !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ||
        !['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(
          req.socket.remoteAddress || '',
        ) ||
        req.headers['sec-fetch-site'] !== 'same-origin' ||
        req.headers['x-exam-client'] !== '1' ||
        (req.headers.origin && req.headers.origin !== 'http://' + host) ||
        !['HEAD', 'GET'].includes(req.method || '')
      ) {
        res.statusCode = 403;
        res.end();
        return;
      }
      try {
        const file = path.resolve('.local-research/ex27/bank.json');
        if (!(await lstat(file)).isFile()) throw Error();
        const info = await stat(file);
        res.setHeader('X-Bank-Revision', String(Math.floor(info.mtimeMs)));
        const summary = await readFile(
          path.resolve('.local-research/ex27/verification-summary.json'),
          'utf8',
        )
          .then((text) => JSON.parse(text))
          .catch(() => undefined);
        if (
          Number.isSafeInteger(summary?.verified) &&
          Number.isSafeInteger(summary?.quarantined)
        ) {
          res.setHeader('X-Bank-Verified', String(summary.verified));
          res.setHeader('X-Bank-Quarantined', String(summary.quarantined));
        }
        res.setHeader('Content-Type', 'application/json');
        res.end(req.method === 'HEAD' ? undefined : await readFile(file));
      } catch {
        res.statusCode = 404;
        res.end();
      }
    });
  },
};
export default defineConfig({
  server: {
    host: '127.0.0.1',
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/.local-research/**',
      ],
    },
  },
  base: process.env.VITE_BASE_PATH ?? '/cfa-pass-system-pro/',
  plugins: [react(), localExam, privateMocksDevPlugin],
  build: { chunkSizeWarningLimit: 700 },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
  },
});
