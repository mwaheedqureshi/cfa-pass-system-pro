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
  assert.deepEqual(plan.fullyVerifiedModules, ['FI-LM1', 'FI-LM2', 'FI-LM3', 'FI-LM4', 'FI-LM5']);
  assert.equal(plan.release, 'v1.11.5');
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
    assert.equal(m.status, i < 5 ? 'content_verified' : 'mapping_verified');
    assert.equal(m.contentStatus, i < 5 ? 'content_verified' : 'content_pending');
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
assert.deepEqual(plan.modules.slice(5), originalPlan.modules.slice(5), 'LM6–LM19 planning records changed');
const lm1Plan = JSON.parse(execFileSync('git', ['show', 'c0032d1:docs/FIXED_INCOME_2027_PLAN.json'], { encoding: 'utf8' }));
assert.deepEqual(plan.modules[0], lm1Plan.modules[0], 'LM1 planning/production record changed');
const lm2Mapping = structuredClone(plan.modules[1]); delete lm2Mapping.actuals; lm2Mapping.status = 'mapping_verified'; lm2Mapping.contentStatus = 'content_pending';
assert.deepEqual(lm2Mapping, originalPlan.modules[1], 'LM2 approved mapping/targets changed');
const lm2Plan = JSON.parse(execFileSync('git', ['show', '3748d84:docs/FIXED_INCOME_2027_PLAN.json'], { encoding: 'utf8' }));
assert.deepEqual(plan.modules.slice(0,2),lm2Plan.modules.slice(0,2),'LM1/LM2 production records changed');
const lm3Mapping=structuredClone(plan.modules[2]);delete lm3Mapping.actuals;lm3Mapping.status='mapping_verified';lm3Mapping.contentStatus='content_pending';
assert.deepEqual(lm3Mapping,originalPlan.modules[2],'LM3 approved targets changed');
const lm3Plan=JSON.parse(execFileSync('git',['show','064f56a:docs/FIXED_INCOME_2027_PLAN.json'],{encoding:'utf8'}));
assert.deepEqual(plan.modules.slice(0,3),lm3Plan.modules.slice(0,3),'LM1–LM3 production records changed');
const lm4Mapping=structuredClone(plan.modules[3]);delete lm4Mapping.actuals;lm4Mapping.status='mapping_verified';lm4Mapping.contentStatus='content_pending';
assert.deepEqual(lm4Mapping,originalPlan.modules[3],'LM4 approved targets changed');
const lm4Plan=JSON.parse(execFileSync('git',['show','0c83ddd:docs/FIXED_INCOME_2027_PLAN.json'],{encoding:'utf8'}));
assert.deepEqual(plan.modules.slice(0,4),lm4Plan.modules.slice(0,4),'LM1–LM4 production records changed');
const lm5Mapping=structuredClone(plan.modules[4]);delete lm5Mapping.actuals;lm5Mapping.status='mapping_verified';lm5Mapping.contentStatus='content_pending';
assert.deepEqual(lm5Mapping,originalPlan.modules[4],'LM5 approved targets changed');
for (const key of ['formulaTargets', 'exhibitTargets', 'tools']) assert.deepEqual(plan[key], originalPlan[key], `Mapping targets changed: ${key}`);
// Negative checks ensure the new gate rejects broken plans, not just the current fixture.
const mutations = [p => p.modules.pop(), p => p.officialYear = 2026, p => p.contentGenerated = false, p => p.modules[0].printedEndPage++, p => p.modules[0].officialQuestionAllocation[0]++, p => p.modules[1].dependencies.push('FI-LM19'), p => p.formulaTargets[0].los = 'FI-LM2-LOS99', p => p.formulaTargets[0].pdfPage = 1, p => p.tools[0].edgeCases = '', p => p.modules[0].futureStudyLessonId = p.modules[1].futureStudyLessonId, p => p.modules[5].contentStatus = 'content_verified', p => p.fullyVerifiedModules.push('FI-LM6')];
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
    assert.equal(a.auditStatus, ['FI-LM1', 'FI-LM2', 'FI-LM3', 'FI-LM4', 'FI-LM5'].includes(m.officialModuleId) ? 'verified' : 'not_started');
    assert.equal(a.contentStatus, ['FI-LM1', 'FI-LM2', 'FI-LM3', 'FI-LM4', 'FI-LM5'].includes(m.officialModuleId) ? 'content_verified' : 'content_pending');
    if (!['FI-LM1', 'FI-LM2', 'FI-LM3', 'FI-LM4', 'FI-LM5'].includes(m.officialModuleId)) assert.deepEqual(a.items, []);
  }
  for (const file of ['source-map.json', 'mock-coverage.json', 'verification-report.md', 'MODULE_VERIFICATION_SUMMARY.md']) await readFile(`${root}/${m.officialModuleId}/${file}`);
}
const status = await json(`${root}/verification-status.json`);
assert.equal(status.status, 'partially_verified'); assert.equal(status.contentGenerated, true); assert.deepEqual(status.fullyVerifiedModules, ['FI-LM1', 'FI-LM2', 'FI-LM3', 'FI-LM4', 'FI-LM5']);
assert.deepEqual(status.moduleStatuses, Object.fromEntries(plan.modules.map((m, i) => [m.officialModuleId, i < 5 ? 'content_verified' : 'mapping_verified'])));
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
// Exam centre navigation is shared UI. Curriculum files retain their original checks.
const examNavigation = ['src/app/router.tsx','src/components/layout/AppSidebar.tsx','src/pages/DashboardPage.tsx'];
const shared = new Set([...examNavigation,'src/content/lessonManifest.ts', 'src/content/lessonManifest.test.ts', 'src/content/curriculum.ts', 'src/pages/PracticePage.tsx', 'src/pages/FlashcardsPage.tsx', 'src/pages/FormulaPage.tsx', 'src/pages/TopicPage.tsx', 'src/hooks/useSearch.ts', 'src/hooks/useContentStats.ts', 'src/components/lessons/LessonResources.tsx', 'src/components/lessons/LessonInteractiveTools.tsx', 'src/components/practice/ChapterExam.tsx', 'src/services/searchService.ts', 'src/content/fixedIncomeCurriculum.ts', 'src/content/fixedIncomeCurriculum.test.ts','src/content/fixedIncomeLm2.test.ts']);
const lm2Baseline = await json(root + '/lm2-public-content-baseline.json');
const lm2Additions = ['public/content/fixed-income/02-fixed-income-cash-flows-and-types.md', 'src/content/fixedIncomeLm2.test.ts', 'src/data/questions/fixed-income-02-fixed-income-cash-flows-and-types.json', 'src/data/flashcards/fixed-income-02-fixed-income-cash-flows-and-types.json', 'src/data/formulas/fixed-income-02-fixed-income-cash-flows-and-types.json', 'src/services/fixedIncomeCashFlowService.ts', 'src/services/fixedIncomeCashFlowService.test.ts', 'src/services/fixedIncomeLm2ChapterService.ts', 'src/services/fixedIncomeLm2ChapterService.test.ts', 'src/components/lessons/CashFlowContingencyExplorer.tsx', 'src/components/lessons/CashFlowContingencyExplorer.test.tsx', 'src/components/practice/FixedIncomeLm2ChapterExam.test.tsx'];
for (const [file, hash] of Object.entries(lm2Baseline.files)) if (!shared.has(file)) assert.equal(digest(await readFile(file)), hash, 'LM1/frozen v1.11.1 asset changed: ' + file);
const lm3Baseline=await json(root+'/lm3-public-content-baseline.json');assert.ok(lm2Additions.every(file=>Object.hasOwn(lm3Baseline.files,file)));
for(const [file,hash] of Object.entries(lm3Baseline.files))if(!shared.has(file))assert.equal(digest(await readFile(file)),hash,'LM1/LM2/frozen v1.11.2 asset changed: '+file);
assert.equal((await readFile('src/content/fixedIncomeLm2.test.ts','utf8')).replaceAll('\r\n','\n').replace('lessonCount).toBe(5)','lessonCount).toBe(2)'),execFileSync('git',['show','3748d84:src/content/fixedIncomeLm2.test.ts'],{encoding:'utf8'}).replaceAll('\r\n','\n'),'LM2 tests changed beyond publication count');
const lm3Additions=['public/content/fixed-income/03-fixed-income-issuance-and-trading.md','src/content/fixedIncomeLm3.test.ts','src/data/questions/fixed-income-03-fixed-income-issuance-and-trading.json','src/data/flashcards/fixed-income-03-fixed-income-issuance-and-trading.json','src/services/marketSegmentTradingService.ts','src/services/marketSegmentTradingService.test.ts','src/services/fixedIncomeLm3ChapterService.ts','src/services/fixedIncomeLm3ChapterService.test.ts','src/components/lessons/MarketSegmentTradingNavigator.tsx','src/components/lessons/MarketSegmentTradingNavigator.test.tsx','src/components/practice/FixedIncomeLm3ChapterExam.test.tsx','src/services/fixedIncomeContentService.ts','src/services/fixedIncomeContentService.test.ts','src/hooks/useFixedIncomeBank.ts','src/hooks/useFixedIncomeBank.test.tsx','src/components/common/BankLoading.tsx','src/pages/FixedIncomeBankRoutes.test.tsx'];
const lm4Baseline=await json(root+'/lm4-public-content-baseline.json');
assert.ok(lm3Additions.every(file=>Object.hasOwn(lm4Baseline.files,file)));
const lm4Shared=new Set([...examNavigation,'src/content/lessonManifest.ts','src/content/lessonManifest.test.ts','src/content/curriculum.ts','src/content/fixedIncomeCurriculum.ts','src/content/fixedIncomeCurriculum.test.ts','src/content/fixedIncomeLm2.test.ts','src/components/lessons/LessonResources.tsx','src/components/lessons/LessonInteractiveTools.tsx','src/components/practice/ChapterExam.tsx','src/services/searchService.ts','src/pages/FormulaPage.tsx','src/pages/PracticePage.tsx','src/pages/TopicPage.tsx','src/services/fixedIncomeContentService.ts','src/services/fixedIncomeContentService.test.ts','src/pages/FixedIncomeBankRoutes.test.tsx']);
for(const [file,hash] of Object.entries(lm4Baseline.files))if(!lm4Shared.has(file))assert.equal(digest(await readFile(file)),hash,'LM1–LM3/frozen v1.11.3 asset changed: '+file);
const lm4Additions=['public/content/fixed-income/04-fixed-income-markets-for-corporate-issuers.md','src/content/fixedIncomeLm4.test.ts','src/data/questions/fixed-income-04-fixed-income-markets-for-corporate-issuers.json','src/data/flashcards/fixed-income-04-fixed-income-markets-for-corporate-issuers.json','src/data/formulas/fixed-income-04-fixed-income-markets-for-corporate-issuers.json','src/services/repoFundingService.ts','src/services/repoFundingService.test.ts','src/services/fixedIncomeLm4ChapterService.ts','src/services/fixedIncomeLm4ChapterService.test.ts','src/components/lessons/RepoCollateralFundingLab.tsx','src/components/lessons/RepoCollateralFundingLab.test.tsx','src/components/practice/FixedIncomeLm4ChapterExam.test.tsx'];
const lm5Baseline=await json(root+'/lm5-public-content-baseline.json');
assert.equal(lm5Baseline.commit,'0c83dddac477b7a9a70d519716b0a9f1cb3f5808');
assert.ok(lm4Additions.every(file=>Object.hasOwn(lm5Baseline.files,file)));
const lm5Shared=new Set([...lm4Shared,'src/content/fixedIncomeLm4.test.ts']);
for(const [file,hash] of Object.entries(lm5Baseline.files))if(!lm5Shared.has(file))assert.equal(digest(await readFile(file)),hash,'LM1–LM4/frozen v1.11.4 asset changed: '+file);
const originalLm4Test=execFileSync('git',['show','0c83ddd:src/content/fixedIncomeLm4.test.ts'],{encoding:'utf8'}).replaceAll('\r\n','\n');
const restoredLm4Test=(await readFile('src/content/fixedIncomeLm4.test.ts','utf8')).replaceAll('\r\n','\n').replace('reports five of nineteen and twelve of fifty-one','reports four of nineteen and ten of fifty-one').replace("version:'1.11.5',verifiedModuleCount:5,verifiedLosCount:12","version:'1.11.4',verifiedModuleCount:4,verifiedLosCount:10").replace('slice(5)','slice(4)');
assert.equal(restoredLm4Test,originalLm4Test,'LM4 learning tests changed beyond aggregate publication expectations');
const newAssets=['src/ex27/library.ts','src/ex27/starter.ts','src/ex27/provider.ts','src/ex27/sync.worker.ts','src/ex27/Centre.tsx','src/ex27/Centre.test.tsx','src/ex27/engine.ts','src/ex27/engine.test.ts','src/ex27/db.ts','src/ex27/centre.css','public/content/fixed-income/05-fixed-income-markets-for-government-issuers.md','src/content/fixedIncomeLm5.test.ts','src/data/questions/fixed-income-05-fixed-income-markets-for-government-issuers.json','src/data/flashcards/fixed-income-05-fixed-income-markets-for-government-issuers.json','src/services/governmentIssuanceService.ts','src/services/governmentIssuanceService.test.ts','src/components/lessons/GovernmentIssuanceNavigator.tsx','src/components/lessons/GovernmentIssuanceNavigator.test.tsx','src/services/fixedIncomeLm5ChapterService.ts','src/services/fixedIncomeLm5ChapterService.test.ts','src/components/practice/FixedIncomeLm5ChapterExam.test.tsx'];
const completeManifest=(await readFile('src/content/lessonManifest.ts','utf8')).replaceAll('\r\n','\n');
const currentManifest=completeManifest.replace(/^\{"id": "fixed-income-05-fixed-income-markets-for-government-issuers"[^\n]*\n/m,'');
assert.equal(currentManifest,execFileSync('git',['show','0c83ddd:src/content/lessonManifest.ts'],{encoding:'utf8'}).replaceAll('\r\n','\n'),'LM1–LM4/frozen manifest changed');
assert.equal(currentManifest.replace(/^\{"id": "fixed-income-04-fixed-income-markets-for-corporate-issuers"[^\n]*\n/m,''),execFileSync('git',['show','064f56a:src/content/lessonManifest.ts'],{encoding:'utf8'}).replaceAll('\r\n','\n'),'LM1–LM3/frozen lesson records changed');
assert.equal((await readFile('src/content/curriculum.ts','utf8')).replaceAll('\r\n','\n').replace(/(id:'fixed-income'.*?lessonCount:)5/,(_,prefix)=>prefix+'3'),execFileSync('git',['show','064f56a:src/content/curriculum.ts'],{encoding:'utf8'}).replaceAll('\r\n','\n'),'Topic records changed beyond LM4 publication');

const oldRegistry = execFileSync('git', ['show', 'c0032d1:src/content/fixedIncomeCurriculum.ts'], { encoding: 'utf8' });
const currentRegistry = await readFile('src/content/fixedIncomeCurriculum.ts', 'utf8');
const priorRegistry=execFileSync('git',['show','064f56a:src/content/fixedIncomeCurriculum.ts'],{encoding:'utf8'});
const lm4Registry=execFileSync('git',['show','0c83ddd:src/content/fixedIncomeCurriculum.ts'],{encoding:'utf8'});
const firstFourRegistry=text=>{const value=text.replaceAll('\r\n','\n');return value.slice(value.indexOf('"id": "FI-LM1"'),value.indexOf('"id": "FI-LM5"'))};
assert.equal(firstFourRegistry(currentRegistry),firstFourRegistry(lm4Registry),'LM1–LM4 registry changed');
const firstThreeRegistry=text=>{const value=text.replaceAll('\r\n','\n');return value.slice(value.indexOf('"id": "FI-LM1"'),value.indexOf('"id": "FI-LM4"'))};
assert.equal(firstThreeRegistry(currentRegistry),firstThreeRegistry(priorRegistry),'LM1–LM3 registry entries changed');
const lm1Entry = text => {const normalized=text.replaceAll('\r\n','\n');return normalized.slice(normalized.indexOf('"id": "FI-LM1"'),normalized.indexOf('"id": "FI-LM2"'))};
assert.equal(lm1Entry(currentRegistry), lm1Entry(oldRegistry), 'LM1 registry entry changed');
for (const [file, hash] of Object.entries(baseline.files)) if (!shared.has(file)) assert.equal(digest(await readFile(file)), hash, `Frozen application asset changed: ${file}`);
const manifestBefore = execFileSync('git', ['show', 'c0032d1:src/content/lessonManifest.ts'], { encoding: 'utf8' }).replaceAll('\r\n', '\n');
const manifestAfter = currentManifest.replace(/^\{"id": "fixed-income-04-fixed-income-markets-for-corporate-issuers"[^\n]*\n/m,'').replace(/^[ \t]*\{"id": "fixed-income-03-fixed-income-issuance-and-trading"[^\n]*\n/m,'').replace(/^\{"id": "fixed-income-02-fixed-income-cash-flows-and-types"[^\n]*\n/m, '');
assert.equal(manifestAfter, manifestBefore, 'Existing lesson records/overrides were changed');
async function walk(dir) { const result = []; for (const e of await readdir(dir, { withFileTypes: true })) { const f = path.join(dir, e.name).replaceAll('\\', '/'); if (e.isDirectory()) result.push(...await walk(f)); else result.push(f); } return result; }
const assetFiles = (await Promise.all(['src', 'public'].map(walk))).flat();
assert.deepEqual(assetFiles.sort(), [...Object.keys(lm5Baseline.files), ...newAssets].sort(), 'Unexpected public/app asset introduced (LM6–LM19 forbidden)');
assert.equal(execFileSync('git', ['ls-files', '.local-research'], { encoding: 'utf8' }).trim(), '', 'Private evidence is tracked');
console.log('Fixed Income mapping valid: 19 modules, 51 LOS; LM1–LM5 content-verified; LM6–LM19 mapping-only; 12 negative checks; original frozen asset hashes preserved.');
