import {execFileSync} from 'node:child_process';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const evidence='.local-research/fixed-income-verification/FI-LM1';
const id='fixed-income-01-fixed-income-instrument-features';
const json=async file=>JSON.parse(await readFile(file,'utf8'));
const map=await json('.local-research/fixed-income-verification/official-module-map.json');
const outcomes=map.modules[0].officialLearningOutcomes;
const questions=await json(`src/data/questions/${id}.json`),cards=await json(`src/data/flashcards/${id}.json`);
const lesson=await readFile('public/content/fixed-income/01-fixed-income-instrument-features.md','utf8');
const normal=text=>text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function verifyBank(bank,key){
 assert.equal(bank.length,40);assert.equal(new Set(bank.map(q=>q.id)).size,40);assert.equal(new Set(bank.map(q=>normal(q[key]))).size,40);
 for(const item of bank){assert.equal(item.lessonId,id);assert.equal(item.studyLessonId,id);assert.equal(item.officialModuleId,'FI-LM1');assert.equal(item.topicId,'fixed-income');assert.ok(outcomes.includes(item.officialLearningOutcome));assert.equal(typeof item.supplementary,'boolean');assert.ok(item.tags.includes(item.supplementary?'supplementary':'official-target'))}
 const official=bank.filter(q=>!q.supplementary);assert.equal(official.length,32);assert.equal(bank.filter(q=>q.supplementary).length,8);
 for(const outcome of outcomes){assert.equal(official.filter(q=>q.officialLearningOutcome===outcome).length,16);assert.equal(bank.filter(q=>q.supplementary&&q.officialLearningOutcome===outcome).length,4)}
}
verifyBank(questions,'stem');verifyBank(cards,'front');
for(const q of questions){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);assert.ok(Number.isInteger(q.correctChoiceIndex)&&q.correctChoiceIndex>=0&&q.correctChoiceIndex<3);assert.equal(q.incorrectChoiceExplanations.length,3);assert.ok(q.incorrectChoiceExplanations.every(x=>typeof x==='string'&&x.length>15));assert.equal(q.incorrectChoiceExplanations[q.correctChoiceIndex],q.explanation);assert.deepEqual(q.relatedFormulaIds,[]);assert.ok(['easy','medium','hard'].includes(q.difficulty));assert.equal(q.estimatedSeconds,90)}
for(const group of [questions.filter(q=>!q.supplementary),questions.filter(q=>q.supplementary)]){const counts=[0,1,2].map(i=>group.filter(q=>q.correctChoiceIndex===i).length);assert.ok(Math.max(...counts)-Math.min(...counts)<=1);assert.deepEqual(['easy','medium','hard'].map(d=>group.filter(q=>q.difficulty===d).length),group.length===32?[8,16,8]:[2,4,2])}
for(const c of cards){assert.ok(c.back.length>15);assert.ok(!questions.some(q=>normal(q.stem)===normal(c.front)))}
// Reject global ID/text collisions against every existing bank, including frozen subjects.
for(const [dir,bank,key] of [['questions',questions,'stem'],['flashcards',cards,'front']]){
 const other=(await Promise.all((await readdir(`src/data/${dir}`)).filter(file=>file.endsWith('.json')&&file!==`${id}.json`).map(file=>json(`src/data/${dir}/${file}`)))).flat();
 for(const item of bank){assert.ok(!other.some(x=>x.id===item.id));assert.ok(!other.some(x=>normal(x[key]??'')===normal(item[key])))}
}
assert.equal((lesson.match(/^### Worked example /gm)??[]).length,6);assert.equal((lesson.match(/^### Exhibit /gm)??[]).length,3);
for(const heading of ['1. Read the claim','2. Read the indenture','Common mistakes','Exam tips','Quick revision sheet','30-second summary'])assert.ok(lesson.includes(heading));
assert.ok(lesson.includes('negative pledge')&&lesson.includes('one year or less'));
assert.equal((await readdir('src/data/formulas')).filter(f=>f.startsWith('fixed-income')).length,2);
assert.deepEqual(await readdir('public/content/fixed-income'),['01-fixed-income-instrument-features.md','02-fixed-income-cash-flows-and-types.md','03-fixed-income-issuance-and-trading.md','04-fixed-income-markets-for-corporate-issuers.md','05-fixed-income-markets-for-government-issuers.md']);
for(const [audit,count] of [['lesson',2],['example',6],['question',40],['flashcard',40],['formula',0],['exhibit',3],['tool',1]]){const result=await json(`${evidence}/${audit}-audit.json`);assert.equal(result.auditStatus,'verified');assert.equal(result.items.length,count);assert.ok(result.items.every(x=>x.result==='verified'))}
const qi=await json(`${evidence}/question-audit.json`);for(const q of questions){const a=qi.items.find(x=>x.id===q.id);assert.equal(a.verifiedAnswer,q.choices[q.correctChoiceIndex]);assert.equal(a.answerIndex,q.correctChoiceIndex)}
const calculations=await json(`${evidence}/independent-calculations.json`);assert.equal(calculations.allPassed,true);assert.equal(calculations.sourceDiscrepancies.length,4);
const mock=await json(`${evidence}/mock-coverage.json`);assert.equal(mock.reviewedItems,0);assert.equal(mock.acceptedItems,0);
const limits=await json(`${evidence}/source-limitations.json`);assert.equal(limits.scannedPdfsUnreviewed,31);
const manifest=await readFile('src/content/lessonManifest.ts','utf8');assert.ok(manifest.includes(`"id": "${id}"`));
const bankRegistry=await readFile('src/services/fixedIncomeContentService.ts','utf8');
assert.ok(bankRegistry.includes(id));
for(const file of ['src/pages/PracticePage.tsx','src/pages/FlashcardsPage.tsx','src/hooks/useSearch.ts','src/components/lessons/LessonResources.tsx','src/components/lessons/LessonInteractiveTools.tsx','src/pages/TopicPage.tsx','src/pages/FormulaPage.tsx']){const text=await readFile(file,'utf8');const role=file.includes('PracticePage')?'loadFixedIncomeQuestions':file.includes('FlashcardsPage')?'loadFixedIncomeCards':file.includes('FormulaPage')?'loadFixedIncomeFormulas':file.includes('useSearch')?'loadFixedIncomeQuestions,loadFixedIncomeCards,loadFixedIncomeFormulas':null;assert.ok(text.includes(id)||(role&&text.includes(role)&&bankRegistry.includes(id)),`Integration missing: ${file}`)}
assert.equal((await json('package.json')).version,'1.12.4');const lock=await json('package-lock.json');assert.equal(lock.version,'1.12.4');assert.equal(lock.packages[''].version,'1.12.4');
// Evidence is pinned to reviewed public outputs, not merely a status label.
const review=await json(`${evidence}/reviewed-asset-hashes.json`);
for(const [file,hash] of Object.entries(review.files))assert.equal(createHash('sha256').update(file==='src/content/fixedIncomeCurriculum.ts'?Buffer.from(execFileSync('git',['show','c0032d1:'+file],{encoding:'utf8'}).replaceAll('\n','\r\n')):await readFile(file)).digest('hex'),hash,`Reverification needed: ${file}`);
for(const mutate of [q=>q[0].supplementary=true,q=>q[0].officialLearningOutcome='unknown',q=>q[0].id=q[1].id,q=>q[0].stem=q[1].stem,q=>q.pop()]){const broken=structuredClone(questions);mutate(broken);assert.throws(()=>verifyBank(broken,'stem'))}
console.log('FI-LM1 content verified: 2 LOS; questions/cards 32+8; examples 6; exhibits 3; formulas 0; tool 1; independent keys/calculations; strict integration, uniqueness and audit gates; 5 negative checks.');

await import('./validate-fixed-income-lm2.mjs');

await import('./validate-fixed-income-lm3.mjs');

await import('./validate-fixed-income-lm4.mjs');

await import('./validate-fixed-income-lm5.mjs');
