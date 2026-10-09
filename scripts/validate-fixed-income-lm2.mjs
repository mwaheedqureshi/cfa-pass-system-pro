import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root='.local-research/fixed-income-verification/FI-LM2',id='fixed-income-02-fixed-income-cash-flows-and-types';
const json=async p=>JSON.parse(await readFile(p,'utf8'));
const source=(await json('.local-research/fixed-income-verification/official-module-map.json')).modules[1];
const outcomes=source.officialLearningOutcomes;
const questions=await json('src/data/questions/'+id+'.json'),cards=await json('src/data/flashcards/'+id+'.json'),formulas=await json('src/data/formulas/'+id+'.json');
const normal=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function bank(items,key){
 assert.equal(items.length,50);assert.equal(new Set(items.map(x=>x.id)).size,50);assert.equal(new Set(items.map(x=>normal(x[key]))).size,50);
 for(const x of items){assert.equal(x.lessonId,id);assert.equal(x.studyLessonId,id);assert.equal(x.topicId,'fixed-income');assert.equal(x.officialModuleId,'FI-LM2');assert.ok(outcomes.includes(x.officialLearningOutcome));assert.equal(typeof x.supplementary,'boolean');assert.ok(x.tags.includes(x.supplementary?'supplementary':'official-target'))}
 assert.equal(items.filter(x=>!x.supplementary).length,40);assert.equal(items.filter(x=>x.supplementary).length,10);
 for(const [i,los] of outcomes.entries()){assert.equal(items.filter(x=>!x.supplementary&&x.officialLearningOutcome===los).length,i===0?30:10);assert.equal(items.filter(x=>x.supplementary&&x.officialLearningOutcome===los).length,i===0?7:3)}
}
bank(questions,'stem');bank(cards,'front');
const allFormulas=(await Promise.all((await readdir('src/data/formulas')).filter(f=>f.endsWith('.json')).map(f=>json('src/data/formulas/'+f)))).flat();
for(const q of questions){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);assert.ok(Number.isInteger(q.correctChoiceIndex)&&q.correctChoiceIndex>=0&&q.correctChoiceIndex<3);assert.equal(q.incorrectChoiceExplanations.length,3);assert.equal(q.incorrectChoiceExplanations[q.correctChoiceIndex],q.explanation);assert.ok(q.incorrectChoiceExplanations.every(x=>x.length>15));assert.equal(q.estimatedSeconds,90);assert.ok(q.relatedFormulaIds.every(id=>allFormulas.some(f=>f.id===id)))}
for(const group of [questions.filter(x=>!x.supplementary),questions.filter(x=>x.supplementary)]){
 const counts=[0,1,2].map(i=>group.filter(x=>x.correctChoiceIndex===i).length);assert.ok(Math.max(...counts)-Math.min(...counts)<=1);
 assert.deepEqual(['easy','medium','hard'].map(d=>group.filter(x=>x.difficulty===d).length),group.length===40?[10,20,10]:[3,5,2]);
}
for(const c of cards){assert.ok(c.back.length>15);assert.ok(!questions.some(q=>normal(q.stem)===normal(c.front)))}
for(const [kind,items,key] of [['questions',questions,'stem'],['flashcards',cards,'front']]){
 const other=(await Promise.all((await readdir('src/data/'+kind)).filter(f=>f.endsWith('.json')&&f!==id+'.json').map(f=>json('src/data/'+kind+'/'+f)))).flat();
 for(const item of items){assert.ok(!other.some(x=>x.id===item.id));assert.ok(!other.some(x=>normal(x[key]??'')===normal(item[key])))}
}
assert.equal(formulas.length,3);assert.deepEqual(formulas.map(f=>f.id),['floating-coupon-fi-02','conversion-ratio-fi-02','conversion-value-fi-02']);
for(const f of formulas){assert.equal(f.relatedLessonId,id);assert.equal(f.studyLessonId,id);assert.equal(f.officialModuleId,'FI-LM2');assert.equal(f.relatedLearningOutcome,outcomes[0]);assert.equal(f.supplementary,false);assert.ok(Object.keys(f.variables).length>=2);assert.ok(f.workedExample&&f.commonMistake&&f.meaning);assert.equal(allFormulas.filter(x=>x.id===f.id).length,1)}
assert.equal(allFormulas.filter(f=>f.id==='loan-payment-04').length,1);
const lesson=await readFile('public/content/fixed-income/02-fixed-income-cash-flows-and-types.md','utf8');
for(const los of outcomes)assert.ok(lesson.includes(los));
assert.equal((lesson.match(/^### Worked example /gm)??[]).length,10);assert.equal((lesson.match(/^### Exhibit /gm)??[]).length,4);
for(const heading of ['Common mistakes','Exam tips','Quick revision sheet','30-second summary'])assert.ok(lesson.includes(heading));
const manifest=await readFile('src/content/lessonManifest.ts','utf8');assert.ok(manifest.includes('"id": "'+id+'"'));
assert.ok(manifest.split('\n').find(line=>line.includes('"id": "'+id+'"')).includes('"loan-payment-04"'));
const bankRegistry=await readFile('src/services/fixedIncomeContentService.ts','utf8');
assert.ok(bankRegistry.includes(id));
for(const file of ['src/pages/PracticePage.tsx','src/pages/FlashcardsPage.tsx','src/pages/FormulaPage.tsx','src/pages/TopicPage.tsx','src/hooks/useSearch.ts','src/components/lessons/LessonResources.tsx','src/components/lessons/LessonInteractiveTools.tsx','src/services/searchService.ts']){const text=await readFile(file,'utf8');const role=file.includes('PracticePage')?'loadFixedIncomeQuestions':file.includes('FlashcardsPage')?'loadFixedIncomeCards':file.includes('FormulaPage')?'loadFixedIncomeFormulas':file.includes('useSearch')?'loadFixedIncomeQuestions,loadFixedIncomeCards,loadFixedIncomeFormulas':null;assert.ok(text.includes(id)||(role&&text.includes(role)&&bankRegistry.includes(id)),'Missing LM2 integration: '+file)}
for(const [kind,count] of [['lesson',2],['example',10],['question',50],['flashcard',50],['formula',4],['exhibit',4],['tool',1]]){const a=await json(root+'/'+kind+'-audit.json');assert.equal(a.auditStatus,'verified');assert.equal(a.contentStatus,'content_verified');assert.equal(a.items.length,count);assert.ok(a.items.every(x=>x.result==='verified'))}
const reviewed=await json(root+'/question-audit.json');for(const q of questions){const a=reviewed.items.find(x=>x.id===q.id);assert.equal(a.verifiedAnswer,q.choices[q.correctChoiceIndex]);assert.equal(a.answerIndex,q.correctChoiceIndex)}
const calculations=await json(root+'/independent-calculations.json');assert.equal(calculations.allPassed,true);assert.equal(calculations.examples.length,10);
const sourceNumbers=await json(root+'/official-numerical-audit.json');assert.ok(sourceNumbers.items.length>=12);assert.equal(sourceNumbers.discrepancies.length,6);
const sourceAudit=await json(root+'/official-source-audit.json');assert.equal(sourceAudit.title,source.officialModuleTitle);assert.deepEqual(sourceAudit.exactOutcomes,outcomes);assert.deepEqual(sourceAudit.pdfPages,[33,63]);assert.deepEqual(sourceAudit.printedPages,[23,53]);assert.equal(sourceAudit.allFreshPagesMatch,true);assert.equal(sourceAudit.nextModuleOpeningConfirmed,true);assert.equal(sourceAudit.nextModuleOpeningPdfPage,65);
const limitations=await json(root+'/source-limitations.json');assert.equal(limitations.scannedPdfsUnreviewed,31);assert.equal(limitations.scannedPdfsVisuallyReviewed,0);assert.equal(limitations.sourceDiscrepancies.length,6);
const mock=await json(root+'/mock-coverage.json');assert.equal(mock.reviewedItems,0);assert.equal(mock.mappedItems,0);assert.equal(mock.claimedVerifiedItems,0);
const inventory=await json(root+'/inventory-revalidation.json');assert.ok(inventory.records.every(x=>!x.contentChanged));
const hashes=await json(root+'/reviewed-asset-hashes.json');for(const [file,hash] of Object.entries(hashes.files))assert.equal(createHash('sha256').update(await readFile(file)).digest('hex'),hash,'Reverification needed: '+file);
for(const mutate of [q=>q.pop(),q=>q[0].id=q[1].id,q=>q[0].stem=q[1].stem,q=>q[0].supplementary=true,q=>q[0].officialLearningOutcome='unknown',q=>q[30].officialLearningOutcome=outcomes[0]]){const broken=structuredClone(questions);mutate(broken);assert.throws(()=>bank(broken,'stem'))}
console.log('FI-LM2 verified: 2 LOS; 40+10 questions/cards; 3 new + 1 reused formulas; 10 examples; 4 exhibits; 1 tool; original keys/source arithmetic, integration and frozen baseline gates; 6 negative checks; no mock/scanned-source claims.');
