import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import path from 'node:path';

const root = '.local-research/fixed-income-verification';
const json = async file => JSON.parse(await readFile(file, 'utf8'));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const requiredDocs = ['MAPPING', 'TARGET_MANIFEST', 'PLAN.json', 'CHANGE_ANALYSIS', 'FORMULA_TARGET_MAP', 'EXHIBIT_TARGET_MAP', 'INTERACTIVE_PLAN', 'ASSESSMENT_PLAN', 'RELEASE_PLAN', 'SOURCE_INVENTORY'];

function validatePlan(plan) {
  assert.equal(plan.officialYear, 2027);
  assert.equal(plan.officialModuleCount, 19);
  assert.equal(plan.officialLearningOutcomeCount, 51);
  assert.equal(plan.status, 'partially_verified');
  assert.equal(plan.contentGenerated, true);
  assert.deepEqual(plan.fullyVerifiedModules, ['FI-LM1']);
  assert.equal(plan.release, 'v1.11.1');
  assert.equal(plan.modules.length, 19);
  assert.equal(new Set(plan.modules.map(m => m.futureStudyLessonId)).size, 19);
  assert.equal(plan.modules.reduce((n, m) => n + m.learningOutcomeCount, 0), 51);
  const ids = new Set(plan.modules.map(m => m.officialModuleId));
  let previousEnd = 12;
  for (const [i, m] of plan.modules.entries()) {
    assert.equal(m.officialModuleId, `FI-LM${i + 1}`);
    assert.equal(m.officialModuleNumber, i + 1);
    assert.ok(m.officialModuleTitle && m.majorConcepts);
    assert.ok(m.futureStudyLessonId.startsWith(`fixed-income-${String(i + 1).padStart(2, '0')}-`));
    assert.equal(m.futureRoute, `/lessons/${m.futureStudyLessonId}`);
    assert.equal(m.status, i === 0 ? 'content_verified' : 'mapping_verified');
    assert.equal(m.contentStatus, i === 0 ? 'content_verified' : 'content_pending');
    assert.ok(m.officialPdfStartPage > previousEnd && m.officialPdfEndPage >= m.officialPdfStartPage);
    assert.ok(m.officialPdfEndPage <= 545);
    assert.equal(m.printedStartPage, m.officialPdfStartPage - 10);
    assert.equal(m.printedEndPage, m.officialPdfEndPage - 10);
    previousEnd = m.officialPdfEndPage;
    assert.ok(m.dependencies.every(id => ids.has(id) && Number(id.slice(5)) < i + 1));
    assert.equal(m.officialQuestionAllocation.length, m.learningOutcomeCount);
    assert.ok(m.officialQuestionAllocation.every(n => Number.isInteger(n) && n > 0));
    assert.equal(m.officialQuestionAllocation.reduce((a, b) => a + b, 0), m.questionTarget);
    for (const key of ['questionTarget', 'supplementaryQuestionTarget', 'flashcardTarget', 'supplementaryFlashcardTarget', 'workedExampleTarget', 'formulaTarget', 'exhibitTarget', 'toolTarget', 'chapterExamTarget']) assert.ok(Number.isInteger(m[key]) && m[key] >= 0, `${m.officialModuleId}: invalid ${key}`);
    assert.ok(m.chapterExamTarget >= 2 * m.learningOutcomeCount && m.chapterExamTarget <= m.questionTarget);
    assert.ok(m.practice.pdfStart >= m.officialPdfStartPage && m.practice.solutionsStart <= m.officialPdfEndPage);
    const formulas = plan.formulaTargets.filter(f => f.module === m.officialModuleId);
    const exhibits = plan.exhibitTargets.filter(f => f.module === m.officialModuleId);
    assert.equal(formulas.length, m.formulaTarget);
    assert.equal(exhibits.length, m.exhibitTarget);
    for (const f of [...formulas, ...exhibits]) assert.ok(f.name && f.pdfPage >= m.officialPdfStartPage && f.pdfPage <= m.officialPdfEndPage);
    for (const f of formulas) {
      assert.ok(new RegExp(`^${m.officialModuleId}-LOS[1-9][0-9]*$`).test(f.los));
      assert.ok(Number(f.los.split('LOS')[1]) <= m.learningOutcomeCount);
      assert.equal(f.status, 'estimate_only');
    }
    assert.equal(plan.tools.filter(t => t.module === m.officialModuleId).length, m.toolTarget);
  }
  for (const list of [plan.formulaTargets, plan.exhibitTargets, plan.tools]) {
    assert.ok(list.every(x => ids.has(x.module)));
    assert.equal(new Set(list.map(x => x.id ?? x.module)).size, list.length);
  }
  for (const t of plan.tools) for (const key of ['name', 'learningPurpose', 'inputs', 'outputs', 'mathematicalDependencies', 'edgeCases', 'proposedUnitTests']) assert.ok(t[key], `Missing tool ${key}`);
}

const plan = await json('docs/FIXED_INCOME_2027_PLAN.json');
validatePlan(plan);
const originalPlan = JSON.parse(execFileSync('git', ['show', '4f99192:docs/FIXED_INCOME_2027_PLAN.json'], { encoding: 'utf8' }));
assert.deepEqual(plan.modules.slice(1), originalPlan.modules.slice(1), 'LM2–LM19 planning records changed');
for (const key of ['formulaTargets', 'exhibitTargets', 'tools']) assert.deepEqual(plan[key], originalPlan[key], `Mapping targets changed: ${key}`);
// Negative checks ensure the new gate rejects broken plans, not just the current fixture.
const mutations = [p => p.modules.pop(), p => p.officialYear = 2026, p => p.contentGenerated = false, p => p.modules[0].printedEndPage++, p => p.modules[0].officialQuestionAllocation[0]++, p => p.modules[1].dependencies.push('FI-LM19'), p => p.formulaTargets[0].los = 'FI-LM2-LOS99', p => p.formulaTargets[0].pdfPage = 1, p => p.tools[0].edgeCases = '', p => p.modules[0].futureStudyLessonId = p.modules[1].futureStudyLessonId, p => p.modules[1].contentStatus = 'content_verified', p => p.fullyVerifiedModules.push('FI-LM2')];
for (const mutate of mutations) { const broken = structuredClone(plan); mutate(broken); assert.throws(() => validatePlan(broken)); }

const map = await json(`${root}/official-module-map.json`);
assert.equal(digest(await readFile(map.sourceFile)), plan.sha256, 'Official source hash changed');
assert.equal(map.sha256, plan.sha256);
assert.equal(map.officialModuleCount, 19);
assert.equal(map.officialLearningOutcomeCount, 51);
const pages = await json(`${root}/official-2027-pages.json`);
assert.equal(pages.length, 553);
for (const m of plan.modules) {
  const source = map.modules.find(x => x.officialModuleId === m.officialModuleId);
  for (const key of ['officialModuleTitle', 'officialPdfStartPage', 'officialPdfEndPage', 'printedStartPage', 'printedEndPage', 'learningOutcomeCount']) assert.equal(m[key], source[key]);
  const opening = pages[m.officialPdfStartPage - 1];
  assert.ok(opening.includes('L E A R N I N G M O D U L E'));
  const normalized = text => text.replace(/\u00ad|\u200b/g, '').replace(/\s+/g, ' ').trim();
  const losText = normalized(opening.split('The candidate should be able to:')[1].split('INTRODUCTION')[0]);
  assert.equal(normalized(source.officialLearningOutcomes.join(' ')), losText, `${m.officialModuleId}: exact LOS do not match source opening`);
  assert.equal(source.officialLearningOutcomes.length, m.learningOutcomeCount);
  const matrix = await json(`${root}/${m.officialModuleId}/coverage-matrix.json`);
  assert.deepEqual(matrix.outcomes.map(x => x.exactOutcome), source.officialLearningOutcomes);
  for (const audit of ['lesson', 'example', 'question', 'flashcard', 'formula', 'exhibit', 'tool']) {
    const a = await json(`${root}/${m.officialModuleId}/${audit}-audit.json`);
    assert.equal(a.auditStatus, m.officialModuleId === 'FI-LM1' ? 'verified' : 'not_started');
    assert.equal(a.contentStatus, m.officialModuleId === 'FI-LM1' ? 'content_verified' : 'content_pending');
    if (m.officialModuleId !== 'FI-LM1') assert.deepEqual(a.items, []);
  }
  for (const file of ['source-map.json', 'mock-coverage.json', 'verification-report.md', 'MODULE_VERIFICATION_SUMMARY.md']) await readFile(`${root}/${m.officialModuleId}/${file}`);
}
const status = await json(`${root}/verification-status.json`);
assert.equal(status.status, 'partially_verified'); assert.equal(status.contentGenerated, true); assert.deepEqual(status.fullyVerifiedModules, ['FI-LM1']);
assert.deepEqual(status.moduleStatuses, Object.fromEntries(plan.modules.map((m, i) => [m.officialModuleId, i === 0 ? 'content_verified' : 'mapping_verified'])));
const first = await json(`${root}/inventory-pass1.json`), second = await json(`${root}/inventory-pass2.json`);
assert.equal(first.fileCount, first.records.length);
assert.equal(first.folderCount, first.folders.length);
assert.equal(second.records.length, first.records.filter(x => ['.pdf', '.docx'].includes(x.extension)).length);
assert.ok(second.records.find(x => x.relativePath === plan.source && x.sha256 === plan.sha256 && x.status === 'text_extracted'));
for (const file of ['2026-2027-change-map.json', '2026-2027-content-comparison.json', 'formula-target-map.json', 'exhibit-target-map.json', 'provider-coverage-map.json', 'mock-coverage-map.json', 'inventory-comparison.json']) await readFile(`${root}/${file}`);
for (const suffix of requiredDocs) {
  const file = suffix === 'PLAN.json' ? 'docs/FIXED_INCOME_2027_PLAN.json' : `docs/FIXED_INCOME_${['MAPPING', 'TARGET_MANIFEST'].includes(suffix) ? '2027_' : ''}${suffix}.md`;
  await readFile(file);
}
// Keep the original baseline. Permit only enumerated LM1 assets and necessary shared integration.
const baseline = await json(`${root}/public-content-baseline.json`);
const shared = new Set(['src/content/lessonManifest.ts', 'src/content/lessonManifest.test.ts', 'src/content/curriculum.ts', 'src/pages/PracticePage.tsx', 'src/pages/FlashcardsPage.tsx', 'src/pages/FormulaPage.tsx', 'src/pages/TopicPage.tsx', 'src/hooks/useSearch.ts', 'src/hooks/useContentStats.ts', 'src/components/lessons/LessonResources.tsx', 'src/components/lessons/LessonInteractiveTools.tsx', 'src/components/practice/ChapterExam.tsx', 'src/services/searchService.ts']);
const additions = ['public/content/fixed-income/01-fixed-income-instrument-features.md', 'src/content/fixedIncomeCurriculum.ts', 'src/content/fixedIncomeCurriculum.test.ts', 'src/data/questions/fixed-income-01-fixed-income-instrument-features.json', 'src/data/flashcards/fixed-income-01-fixed-income-instrument-features.json', 'src/services/fixedIncomeInstrumentService.ts', 'src/services/fixedIncomeInstrumentService.test.ts', 'src/services/fixedIncomeChapterService.ts', 'src/services/fixedIncomeChapterService.test.ts', 'src/components/lessons/InstrumentCovenantClassifier.tsx', 'src/components/lessons/InstrumentCovenantClassifier.test.tsx', 'src/components/practice/FixedIncomeChapterExam.test.tsx'];
for (const [file, hash] of Object.entries(baseline.files)) if (!shared.has(file)) assert.equal(digest(await readFile(file)), hash, `Frozen application asset changed: ${file}`);
const manifestBefore = execFileSync('git', ['show', '4f99192:src/content/lessonManifest.ts'], { encoding: 'utf8' }).replaceAll('\r\n', '\n');
const manifestAfter = (await readFile('src/content/lessonManifest.ts', 'utf8')).replaceAll('\r\n', '\n').replace(/^\{"id": "fixed-income-01-fixed-income-instrument-features"[^\n]*\n/m, '');
assert.equal(manifestAfter, manifestBefore, 'Existing lesson records/overrides were changed');
async function walk(dir) { const result = []; for (const e of await readdir(dir, { withFileTypes: true })) { const f = path.join(dir, e.name).replaceAll('\\', '/'); if (e.isDirectory()) result.push(...await walk(f)); else result.push(f); } return result; }
const assetFiles = (await Promise.all(['src', 'public'].map(walk))).flat();
assert.deepEqual(assetFiles.sort(), [...Object.keys(baseline.files), ...additions].sort(), 'Unexpected public/app asset introduced (LM2–LM19 forbidden)');
assert.equal(execFileSync('git', ['ls-files', '.local-research'], { encoding: 'utf8' }).trim(), '', 'Private evidence is tracked');
console.log('Fixed Income mapping valid: 19 modules, 51 LOS; only LM1 content-verified; LM2–LM19 mapping-only; 12 negative checks; original frozen asset hashes preserved.');
