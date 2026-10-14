import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root='.local-research/fixed-income-verification/FI-LM5',id='fixed-income-05-fixed-income-markets-for-government-issuers';
const json=async p=>JSON.parse(await readFile(p,'utf8'));
const source=(await json('.local-research/fixed-income-verification/official-module-map.json')).modules[4],outcomes=source.officialLearningOutcomes;
const questions=await json('src/data/questions/'+id+'.json'),cards=await json('src/data/flashcards/'+id+'.json');
const normal=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function bank(items,key){
 assert.equal(items.length,38);assert.equal(new Set(items.map(x=>x.id)).size,38);assert.equal(new Set(items.map(x=>normal(x[key]))).size,38);
 for(const x of items){assert.equal(x.lessonId,id);assert.equal(x.studyLessonId,id);assert.equal(x.topicId,'fixed-income');assert.equal(x.officialModuleId,'FI-LM5');assert.ok(outcomes.includes(x.officialLearningOutcome));assert.equal(typeof x.supplementary,'boolean');assert.ok(x.tags.includes(x.supplementary?'supplementary':'official-target'))}
 assert.equal(items.filter(x=>!x.supplementary).length,30);assert.equal(items.filter(x=>x.supplementary).length,8);
 for(const o of outcomes){assert.equal(items.filter(x=>!x.supplementary&&x.officialLearningOutcome===o).length,15);assert.equal(items.filter(x=>x.supplementary&&x.officialLearningOutcome===o).length,4)}
}
bank(questions,'stem');bank(cards,'front');
for(const q of questions){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);assert.ok(Number.isInteger(q.correctChoiceIndex)&&q.correctChoiceIndex>=0&&q.correctChoiceIndex<3);assert.equal(q.incorrectChoiceExplanations.length,3);assert.equal(q.incorrectChoiceExplanations[q.correctChoiceIndex],q.explanation);assert.ok(q.incorrectChoiceExplanations.every(s=>s.length>20));assert.equal(q.estimatedSeconds,90);assert.deepEqual(q.relatedFormulaIds,[])}
for(const group of [questions.filter(q=>!q.supplementary),questions.filter(q=>q.supplementary)]){
 const positions=[0,1,2].map(i=>group.filter(q=>q.correctChoiceIndex===i).length);assert.ok(Math.max(...positions)-Math.min(...positions)<=1);
 assert.deepEqual(['easy','medium','hard'].map(d=>group.filter(q=>q.difficulty===d).length),group.length===30?[8,15,7]:[2,4,2]);
}
for(const c of cards){assert.ok(c.back.length>20);assert.ok(!questions.some(q=>normal(q.stem)===normal(c.front)))}
for(const [kind,items,key] of [['questions',questions,'stem'],['flashcards',cards,'front']]){
 const other=(await Promise.all((await readdir('src/data/'+kind)).filter(f=>f.endsWith('.json')&&f!==id+'.json').map(f=>json('src/data/'+kind+'/'+f)))).flat();
 for(const x of items){assert.ok(!other.some(y=>y.id===x.id));assert.ok(!other.some(y=>normal(y[key]??'')===normal(x[key])))}
}
assert.ok(!(await readdir('src/data/formulas')).includes(id+'.json'));
const lesson=await readFile('public/content/fixed-income/05-fixed-income-markets-for-government-issuers.md','utf8');
for(const o of outcomes)assert.ok(lesson.includes(o));
assert.equal((lesson.match(/^### Worked example /gm)??[]).length,5);assert.equal((lesson.match(/^### Exhibit /gm)??[]).length,2);
for(const heading of ['Sovereign funding','Fiscal policy versus debt management','The economic balance sheet','Maturity choice','Currency and external creditors','Local and regional authorities','Quasi-government agencies','Supranational organizations','Competitive and non-competitive bids','Secondary trading','Examination pitfalls and revision','Summary'])assert.ok(lesson.includes(heading));
const manifest=await readFile('src/content/lessonManifest.ts','utf8'),record=JSON.parse(manifest.split('\n').find(line=>line.includes('"id": "'+id+'"')).trim().replace(/,$/,''));
assert.deepEqual(record.formulaIds,[]);assert.deepEqual(record.officialLearningOutcomes,outcomes);assert.equal(record.order,5);assert.equal(record.status,'available');
const registry=await readFile('src/services/fixedIncomeContentService.ts','utf8');for(const kind of ['questions','flashcards'])assert.ok(registry.includes("import('../data/"+kind+'/'+id+".json')"));
for(const [file,token] of [['src/pages/PracticePage.tsx',id],['src/pages/FlashcardsPage.tsx','loadFixedIncomeCards'],['src/pages/FormulaPage.tsx',id],['src/hooks/useSearch.ts','loadFixedIncomeQuestions,loadFixedIncomeCards,loadFixedIncomeFormulas'],['src/pages/TopicPage.tsx',id],['src/components/lessons/LessonResources.tsx',id],['src/components/lessons/LessonInteractiveTools.tsx',id],['src/services/searchService.ts',id]])assert.ok((await readFile(file,'utf8')).includes(token),'MissingLM5integration:'+file);
for(const [kind,count] of [['lesson',2],['example',5],['question',38],['flashcard',38],['formula',0],['exhibit',2],['tool',1]]){const a=await json(root+'/'+kind+'-audit.json');assert.equal(a.auditStatus,'verified');assert.equal(a.contentStatus,'content_verified');assert.equal(a.items.length,count);assert.ok(a.items.every(x=>x.result==='verified'))}
const reviewed=await json(root+'/question-audit.json');for(const q of questions){const a=reviewed.items.find(x=>x.id===q.id);assert.equal(a.verifiedAnswer,q.choices[q.correctChoiceIndex]);assert.equal(a.answerIndex,q.correctChoiceIndex);assert.ok(a.sourcePdfPage>=117&&a.sourcePdfPage<=136);assert.equal(a.distractorsReviewed,true);assert.ok(a.independentReason)}
const calcs=await json(root+'/independent-calculations.json');assert.equal(calcs.allPassed,true);assert.equal(calcs.examples.length,5);assert.equal(Number(calcs.examples[0].grossFinancing),17);assert.equal(Number(calcs.examples[2].secondDollars),4800000);assert.equal(Number(calcs.examples[4].uniformProceeds),8919000);assert.equal(Number(calcs.examples[4].multipleProceeds),8976000);
const nums=await json(root+'/official-numerical-audit.json');assert.equal(nums.numberedEquations,0);assert.equal(nums.items.length,8);assert.ok(nums.items.every(x=>x.result==='verified'));assert.equal(Number(nums.items[4].couponPercent),1.875);
const audit=await json(root+'/official-source-audit.json');assert.equal(audit.title,source.officialModuleTitle);assert.deepEqual(audit.exactOutcomes,outcomes);assert.deepEqual(audit.pdfPages,[117,136]);assert.deepEqual(audit.printedPages,[107,126]);assert.equal(audit.allFreshPagesMatch,true);assert.equal(audit.allPagesRead,true);assert.equal(audit.freshPageCount,20);assert.equal(audit.sourceExhibits,2);assert.equal(audit.nextModuleOpeningConfirmed,true);
const evidence=await json(root+'/source-evidence-matrix.json');assert.deepEqual(evidence.outcomes.map(x=>x.exactOutcome),outcomes);for(const x of evidence.outcomes){assert.ok(x.definitions.length&&x.concepts.length&&x.learningChecks.length);assert.deepEqual(x.formulas,[])}
const limits=await json(root+'/source-limitations.json');assert.equal(limits.scannedPdfsUnreviewed,31);assert.equal(limits.scannedPdfsVisuallyReviewed,0);assert.equal(limits.sourceDiscrepancies.length,4);
const errata=await json(root+'/errata-review.json');assert.equal(errata.noticeIssueDate,'October 2026');assert.equal(errata.reviewed,true);assert.deepEqual(errata.applicableCorrections,[]);
const secondary=await json(root+'/secondary-source-review.json');assert.equal(secondary.reviewedTextPages.length,7);assert.equal(secondary.actualBrandYear,2025);assert.equal(secondary.authority,false);
assert.equal((await json(root+'/year-comparison.json')).unchanged,true);
const mock=await json(root+'/mock-coverage.json');for(const key of ['reviewedItems','mappedItems','acceptedItems','excludedItems','claimedVerifiedItems'])assert.equal(mock[key],0);
const inv=await json(root+'/inventory-revalidation.json');assert.equal(inv.records.length,218);assert.ok(inv.records.every(x=>!x.contentChanged));
const hashes=await json(root+'/reviewed-asset-hashes.json');assert.equal(Object.keys(hashes.files).length,6);for(const [file,hash] of Object.entries(hashes.files))assert.equal(createHash('sha256').update(await readFile(file)).digest('hex'),hash,'Reverification needed:'+file);
const chapter=await json(root+'/chapter-exam-audit.json');assert.deepEqual(chapter.outcomeAllocation,[6,6]);assert.equal(chapter.questionCount,12);assert.equal(chapter.minutes,18);assert.equal(chapter.officialOnly,true);
for(const mutate of [q=>q.pop(),q=>q[0].id=q[1].id,q=>q[0].stem=q[1].stem,q=>q[0].supplementary=true,q=>q[0].officialLearningOutcome='unknown',q=>q[0].officialLearningOutcome=outcomes[1]]){const broken=structuredClone(questions);mutate(broken);assert.throws(()=>bank(broken,'stem'))}
console.log('FI-LM5 verified:2exactLOS;30+8questions/cards;0formula records;5examples;2exhibits;1navigator;38independent semantic keys andDecimal fixtures;6negative checks;mock/scan limits retained.');
