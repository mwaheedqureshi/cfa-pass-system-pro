import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root='.local-research/fixed-income-verification/FI-LM3',id='fixed-income-03-fixed-income-issuance-and-trading';
const json=async p=>JSON.parse(await readFile(p,'utf8'));
const source=(await json('.local-research/fixed-income-verification/official-module-map.json')).modules[2],outcomes=source.officialLearningOutcomes;
const questions=await json('src/data/questions/'+id+'.json'),cards=await json('src/data/flashcards/'+id+'.json');
const normal=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function bank(items,key){
 assert.equal(items.length,45);assert.equal(new Set(items.map(x=>x.id)).size,45);assert.equal(new Set(items.map(x=>normal(x[key]))).size,45);
 for(const x of items){assert.equal(x.lessonId,id);assert.equal(x.studyLessonId,id);assert.equal(x.topicId,'fixed-income');assert.equal(x.officialModuleId,'FI-LM3');assert.ok(outcomes.includes(x.officialLearningOutcome));assert.equal(typeof x.supplementary,'boolean');assert.ok(x.tags.includes(x.supplementary?'supplementary':'official-target'))}
 assert.equal(items.filter(x=>!x.supplementary).length,36);assert.equal(items.filter(x=>x.supplementary).length,9);
 for(const los of outcomes){assert.equal(items.filter(x=>!x.supplementary&&x.officialLearningOutcome===los).length,12);assert.equal(items.filter(x=>x.supplementary&&x.officialLearningOutcome===los).length,3)}
}
bank(questions,'stem');bank(cards,'front');
for(const q of questions){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);assert.ok(Number.isInteger(q.correctChoiceIndex)&&q.correctChoiceIndex>=0&&q.correctChoiceIndex<3);assert.equal(q.incorrectChoiceExplanations.length,3);assert.equal(q.incorrectChoiceExplanations[q.correctChoiceIndex],q.explanation);assert.ok(q.incorrectChoiceExplanations.every(x=>x.length>15));assert.deepEqual(q.relatedFormulaIds,[]);assert.equal(q.estimatedSeconds,90)}
for(const group of [questions.filter(x=>!x.supplementary),questions.filter(x=>x.supplementary)]){
 assert.deepEqual([0,1,2].map(i=>group.filter(x=>x.correctChoiceIndex===i).length),group.length===36?[12,12,12]:[3,3,3]);
 assert.deepEqual(['easy','medium','hard'].map(d=>group.filter(x=>x.difficulty===d).length),group.length===36?[9,18,9]:[2,5,2]);
}
for(const c of cards){assert.ok(c.back.length>15);assert.ok(!questions.some(q=>normal(q.stem)===normal(c.front)))}
for(const [kind,items,key] of [['questions',questions,'stem'],['flashcards',cards,'front']]){
 const other=(await Promise.all((await readdir('src/data/'+kind)).filter(f=>f.endsWith('.json')&&f!==id+'.json').map(f=>json('src/data/'+kind+'/'+f)))).flat();
 for(const item of items){assert.ok(!other.some(x=>x.id===item.id));assert.ok(!other.some(x=>normal(x[key]??'')===normal(item[key])))}
}
assert.ok(!(await readdir('src/data/formulas')).includes(id+'.json'),'Unsupported formulas added');
const lesson=await readFile('public/content/fixed-income/03-fixed-income-issuance-and-trading.md','utf8');
for(const los of outcomes)assert.ok(lesson.includes(los));
assert.equal((lesson.match(/^### Worked example /gm)??[]).length,6);assert.equal((lesson.match(/^### Exhibit /gm)??[]).length,3);
for(const heading of ['Common mistakes','Exam tips','Quick revision sheet','30-second summary'])assert.ok(lesson.includes(heading));
const manifest=await readFile('src/content/lessonManifest.ts','utf8');assert.ok(manifest.split('\n').find(line=>line.includes('"id": "'+id+'"')).includes('"formulaIds": []'));
const registry=await readFile('src/services/fixedIncomeContentService.ts','utf8');assert.ok(registry.includes('questions/'+id+'.json')&&registry.includes('flashcards/'+id+'.json'));
for(const [file,token] of [['src/pages/PracticePage.tsx','loadFixedIncomeQuestions'],['src/pages/FlashcardsPage.tsx','loadFixedIncomeCards'],['src/pages/FormulaPage.tsx',id],['src/hooks/useSearch.ts','loadFixedIncomeQuestions,loadFixedIncomeCards,loadFixedIncomeFormulas'],['src/pages/TopicPage.tsx',id],['src/components/lessons/LessonResources.tsx',id],['src/components/lessons/LessonInteractiveTools.tsx',id],['src/services/searchService.ts',id]])assert.ok((await readFile(file,'utf8')).includes(token),'Missing LM3 integration '+file);
for(const [kind,count] of [['lesson',3],['example',6],['question',45],['flashcard',45],['formula',0],['exhibit',3],['tool',1]]){const a=await json(root+'/'+kind+'-audit.json');assert.equal(a.auditStatus,'verified');assert.equal(a.contentStatus,'content_verified');assert.equal(a.items.length,count);assert.ok(a.items.every(x=>x.result==='verified'))}
const reviewed=await json(root+'/question-audit.json');for(const q of questions){const a=reviewed.items.find(x=>x.id===q.id);assert.equal(a.verifiedAnswer,q.choices[q.correctChoiceIndex]);assert.equal(a.answerIndex,q.correctChoiceIndex);assert.ok(a.sourcePdfPage>=65&&a.sourcePdfPage<=87)}
const calculations=await json(root+'/independent-calculations.json');assert.equal(calculations.allPassed,true);assert.equal(calculations.examples.length,6);assert.equal(calculations.examples[2].rated,'93');assert.equal(calculations.examples[2].short,'97');assert.equal(calculations.examples[5].bookMinutes,165);
const numbers=await json(root+'/official-numerical-audit.json');assert.equal(numbers.sourceEquationCount,0);assert.equal(numbers.items.length,15);assert.ok(numbers.items.every(x=>x.result==='verified'));
const audit=await json(root+'/official-source-audit.json');assert.equal(audit.title,source.officialModuleTitle);assert.deepEqual(audit.exactOutcomes,outcomes);assert.deepEqual(audit.pdfPages,[65,87]);assert.deepEqual(audit.printedPages,[55,77]);assert.equal(audit.allFreshPagesMatch,true);assert.equal(audit.allPagesRead,true);assert.equal(audit.freshPageCount,23);
const limitations=await json(root+'/source-limitations.json');assert.equal(limitations.scannedPdfsUnreviewed,31);assert.equal(limitations.scannedPdfsVisuallyReviewed,0);assert.equal(limitations.sourceDiscrepancies.length,4);
const errata=await json(root+'/errata-review.json');assert.equal(errata.noticeIssueDate,'October 2026');assert.equal(errata.curriculumPrintedPage,77);assert.equal(errata.reviewedNoticePdfPage,27);assert.ok(errata.paraphrasedCorrection.includes('distressed debt/hedge funds'));
const secondary=await json(root+'/secondary-source-review.json');assert.equal(secondary.reviewedTextPages.length,9);assert.equal(secondary.actualBrandYear,2024);assert.equal(secondary.authority,false);
const mock=await json(root+'/mock-coverage.json');assert.equal(mock.reviewedItems,0);assert.equal(mock.mappedItems,0);assert.equal(mock.claimedVerifiedItems,0);
const inventory=await json(root+'/inventory-revalidation.json');assert.equal(inventory.records.length,218);assert.ok(inventory.records.every(x=>!x.contentChanged));
const hashes=await json(root+'/reviewed-asset-hashes.json');for(const [file,hash] of Object.entries(hashes.files))assert.equal(createHash('sha256').update(await readFile(file)).digest('hex'),hash,'Reverification needed: '+file);
const chapter=await json(root+'/chapter-exam-audit.json');assert.deepEqual(chapter.outcomeAllocation,[4,4,4]);assert.equal(chapter.questionCount,12);assert.equal(chapter.minutes,18);assert.equal(chapter.officialOnly,true);
for(const mutate of [q=>q.pop(),q=>q[0].id=q[1].id,q=>q[0].stem=q[1].stem,q=>q[0].supplementary=true,q=>q[0].officialLearningOutcome='unknown',q=>q[12].officialLearningOutcome=outcomes[0]]){const broken=structuredClone(questions);mutate(broken);assert.throws(()=>bank(broken,'stem'))}
console.log('FI-LM3 verified: 3 exact LOS; 36+9 questions/cards; 0 formulas; 6 examples; 3 exhibits; 1 tool; official errata applied; independent keys/arithmetic and reviewed hashes; 6 negative checks; no mock/scan claims.');
