import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const read = (path) => readFileSync(path, 'utf8');
for (const page of [
  'app/router',
  'pages/DashboardPage',
  'components/layout/AppSidebar',
]) {
  assert(read('src/' + page + '.tsx').includes('/exam-questions-2027'));
}
assert(
  read('src/app/router.tsx').includes("lazy(()=>import('../ex27/Centre'))"),
);
assert.equal(read('dist/404.html'), read('dist/index.html'));
assert.equal(read('dist/exam-questions-2027/index.html'), read('dist/index.html'));
const privateFile = '.local-research/ex27/bank.json';
const samples = existsSync(privateFile)
  ? JSON.parse(read(privateFile))
      .questions.flatMap((q) => [
        q.id,
        q.stem,
        ...[
          q.exhibit,
          q.solution,
          ...(q.exhibits || []),
          ...(q.solutions || []),
        ].map((src) => src?.slice(500, 700)),
      ])
      .filter((x) => x?.length >= 20)
  : [];
const files = readdirSync('dist', {
  recursive: true,
  withFileTypes: true,
}).filter((x) => x.isFile());
for (const f of files) {
  const path = f.parentPath + '/' + f.name;
  if (
    path.replaceAll('\\', '/') ===
    'dist/docs/OFFICIAL_2027_LEVEL_I_TOPIC_OUTLINE.pdf'
  ) {
    assert.equal(
      createHash('sha256').update(readFileSync(path)).digest('hex'),
      '7099c76889428357ffb4f562a88fe7974e71808054f02df90526c2b6102c3c01',
    );
    continue;
  }
  assert(!/private-mocks|\.local-research|[/\\]bank\.json|\.pdf$/i.test(path));
  const data = read(path);
  assert(
    !data.includes('C:\\Users\\') &&
      !data.includes('/__exam_local') &&
      !samples.some((sample) => data.includes(sample)),
    'Private content detected in ' + path,
  );
}
console.log(
  'Exam navigation and production isolation checks passed',
  files.length,
  'files',
);
