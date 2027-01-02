import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { readFile, stat, lstat } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';

// The public catalog is built exclusively from the app's published practice files and original drills.
function publicCatalog() {
  const slugs = [
    'ethics',
    'quantitative-methods',
    'economics',
    'financial-statement-analysis',
    'corporate-issuers',
    'equity-investments',
    'fixed-income',
    'derivatives',
    'alternatives',
    'portfolio',
  ];
  const sets = slugs.map(() => [] as object[]);
  const root = 'src/data/questions';
  for (const file of readdirSync(root)
    .filter((n) => n.endsWith('.json'))
    .sort()) {
    const rows = JSON.parse(readFileSync(path.join(root, file), 'utf8'));
    for (const [index, q] of rows.entries()) {
      const topic = slugs.indexOf(q.topicId);
      if (topic < 0) throw Error('Unknown practice topic');
      const options = [...q.choices];
      // These two frozen regression exercises repeat a distractor. Keep the key and replace only the extra copy.
      if (q.id === 'q10-36' && options[1] === '3') options[1] = '6';
      if (q.id === 'q10-40' && options[2] === '3') options[2] = '10';
      sets[topic].push({
        id: 'public-' + q.id,
        document: q.lessonId,
        number: index + 1,
        provider: 'CFA Pass System · Curriculum',
        module: q.officialModuleId,
        difficulty: q.difficulty,
        stem: q.stem,
        options,
        key: q.correctChoiceIndex,
        explanation: q.explanation,
      });
    }
  }
  const extra: Record<string, string[][]> = JSON.parse(
    readFileSync('scripts/ex27-original.json', 'utf8'),
  );
  for (const [t, drills] of Object.entries(extra)) {
    for (const [i, [stem, answer, b, c, explanation]] of drills.entries()) {
      const id = 'public-exam-' + slugs[+t] + '-' + (i + 1);
      const key = createHash('sha256').update(id).digest()[0] % 3;
      const options = [b, c];
      options.splice(key, 0, answer);
      sets[+t].push({
        id,
        document: 'Level I exam practice',
        provider: 'CFA Pass System · Exam',
        number: i + 1,
        stem,
        options,
        key,
        explanation,
      });
    }
  }
  const files = new Map<string, string>();
  const parts = sets.map((rows, i) => {
    const data = JSON.stringify(rows);
    const hash = createHash('sha256').update(data).digest('hex').slice(0, 16);
    const file = slugs[i] + '-' + hash + '.json';
    files.set(file, data);
    return { file, count: rows.length };
  });
  const revision = createHash('sha256')
    .update(JSON.stringify(parts))
    .digest('hex')
    .slice(0, 16);
  files.set('index.json', JSON.stringify({ revision, parts }));
  return files;
}
const publicExam: Plugin = {
  name: 'public-exam-catalog',
  generateBundle() {
    for (const [file, source] of publicCatalog())
      this.emitFile({ type: 'asset', fileName: 'exam-data/' + file, source });
  },
  configureServer(server) {
    const files = publicCatalog();
    server.middlewares.use(
      server.config.base + 'exam-data',
      (req, res, next) => {
        const data = files.get(req.url?.slice(1).split('?')[0] || '');
        if (!data) return next();
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(data);
      },
    );
  },
};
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
  plugins: [react(), publicExam, localExam, privateMocksDevPlugin],
  build: { chunkSizeWarningLimit: 700 },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
  },
});
