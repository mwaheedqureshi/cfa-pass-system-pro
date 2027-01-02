import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const read = (path) => readFileSync(path, 'utf8');
const catalog = JSON.parse(read('dist/exam-data/index.json'));
assert.equal(catalog.parts.length, 10);
const ids = new Set();
const expected = [30, 555, 410, 595, 360, 635, 223, 24, 24, 24];
for (const [i, { file, count }] of catalog.parts.entries()) {
  const data = read('dist/exam-data/' + file);
  assert(
    file.endsWith(
      createHash('sha256').update(data).digest('hex').slice(0, 16) + '.json',
    ),
  );
  const records = JSON.parse(data);
  assert.equal(count, expected[i]);
  assert.equal(records.length, count);
  for (const row of records) {
    assert(row.id.startsWith('public-') && !ids.has(row.id));
    ids.add(row.id);
    assert(
      row.provider.startsWith('CFA Pass System') && row.stem && row.explanation,
    );
    assert.equal(new Set(row.options.map((x) => x.trim())).size, 3);
    assert([0, 1, 2].includes(row.key));
  }
}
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
assert.equal(
  read('dist/exam-questions-2027/index.html'),
  read('dist/index.html'),
);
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
