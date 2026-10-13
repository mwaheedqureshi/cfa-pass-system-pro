import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root='.local-research/fixed-income-verification/FI-LM4',id='fixed-income-04-fixed-income-markets-for-corporate-issuers';
const json=async p=>JSON.parse(await readFile(p,'utf8'));
const source=(await json('.local-research/fixed-income-verification/official-module-map.json')).modules[3],outcomes=source.officialLearningOutcomes;
const questions=await json('src/data/questions/'+id+'.json'),cards=await json('src/data/flashcards/'+id+'.json'),formulas=await json('src/data/formulas/'+id+'.json');
const normal=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function bank(items,key){
 assert.equal(items.length,50);assert.equal(new Set(items.map(x=>x.id)).size,50);assert.equal(new Set(items.map(x=>normal(x[key]))).size,50);
 for(const x of items){assert.equal(x.lessonId,id);assert.equal(x.studyLessonId,id);assert.equal(x.topicId,'fixed-income');assert.equal(x.officialModuleId,'FI-LM4');assert.ok(outcomes.includes(x.officialLearningOutcome));assert.equal(typeof x.supplementary,'boolean');assert.ok(x.tags.includes(x.supplementary?'supplementary':'official-target'))}
 assert.equal(items.filter(x=>!x.supplementary).length,40);assert.equal(items.filter(x=>x.supplementary).length,10);
 for(const [i,los] of outcomes.entries()){assert.equal(items.filter(x=>!x.supplementary&&x.officialLearningOutcome===los).length,[10,20,10][i]);assert.equal(items.filter(x=>x.supplementary&&x.officialLearningOutcome===los).length,[3,4,3][i])}
}
bank(questions,'stem');bank(cards,'front');
const allFormulas=(await Promise.all((await readdir('src/data/formulas')).filter(f=>f.endsWith('.json')).map(f=>json('src/data/formulas/'+f)))).flat();
for(const q of questions){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);assert.ok(Number.isInteger(q.correctChoiceIndex)&&q.correctChoiceIndex>=0&&q.correctChoiceIndex<3);assert.equal(q.incorrectChoiceExplanations.length,3);assert.equal(q.incorrectChoiceExplanations[q.correctChoiceIndex],q.explanation);assert.ok(q.incorrectChoiceExplanations.every(x=>x.length>15));assert.equal(q.estimatedSeconds,90);assert.ok(q.relatedFormulaIds.every(fid=>allFormulas.some(f=>f.id===fid)))}
for(const group of [questions.filter(x=>!x.supplementary),questions.filter(x=>x.supplementary)]){
 const counts=[0,1,2].map(i=>group.filter(x=>x.correctChoiceIndex===i).length);assert.ok(Math.max(...counts)-Math.min(...counts)<=1);
 assert.deepEqual(['easy','medium','hard'].map(d=>group.filter(x=>x.difficulty===d).length),group.length===40?[10,20,10]:[3,5,2]);
}
for(const c of cards){assert.ok(c.back.length>15);assert.ok(!questions.some(q=>normal(q.stem)===normal(c.front)))}
for(const [kind,items,key] of [['questions',questions,'stem'],['flashcards',cards,'front']]){
 const other=(await Promise.all((await readdir('src/data/'+kind)).filter(f=>f.endsWith('.json')&&f!==id+'.json').map(f=>json('src/data/'+kind+'/'+f)))).flat();
 for(const item of items){assert.ok(!other.some(x=>x.id===item.id));assert.ok(!other.some(x=>normal(x[key]??'')===normal(item[key])))}
}
assert.equal(formulas.length,4);assert.deepEqual(formulas.map(f=>f.id),['repo-initial-margin-fi-04','repo-haircut-fi-04','repo-variation-margin-fi-04','repo-repurchase-fi-04']);
for(const f of formulas){assert.equal(f.relatedLessonId,id);assert.equal(f.studyLessonId,id);assert.equal(f.officialModuleId,'FI-LM4');assert.equal(f.relatedLearningOutcome,outcomes[1]);assert.equal(f.supplementary,false);assert.ok(Object.keys(f.variables).length>=3);assert.ok(f.workedExample&&f.commonMistake&&f.meaning&&f.intuition);assert.equal(allFormulas.filter(x=>x.id===f.id).length,1)}
assert.equal(allFormulas.filter(f=>f.id==='ebit-interest-coverage-fsa-11').length,1);
const lesson=await readFile('public/content/fixed-income/04-fixed-income-markets-for-corporate-issuers.md','utf8');
for(const los of outcomes)assert.ok(lesson.includes(los));
assert.equal((lesson.match(/^### Worked example /gm)??[]).length,9);assert.equal((lesson.match(/^### Exhibit /gm)??[]).length,4);
for(const heading of ['Common mistakes','Exam tips','Quick revision sheet','30-second summary'])assert.ok(lesson.includes(heading));
const manifest=await readFile('src/content/lessonManifest.ts','utf8'),record=JSON.parse(manifest.split('\n').find(line=>line.includes('"id": "'+id+'"')).trim().replace(/,$/,''));
assert.deepEqual(record.formulaIds,[...formulas.map(f=>f.id),'ebit-interest-coverage-fsa-11']);assert.deepEqual(record.officialLearningOutcomes,outcomes);
const registry=await readFile('src/services/fixedIncomeContentService.ts','utf8');for(const kind of ['questions','flashcards','formulas'])assert.ok(registry.includes("import('../data/"+kind+'/'+id+".json')"));
for(const [file,token] of [['src/pages/PracticePage.tsx',id],['src/pages/FlashcardsPage.tsx','loadFixedIncomeCards'],['src/pages/FormulaPage.tsx',"topicId==='fixed-income'"],['src/hooks/useSearch.ts','loadFixedIncomeQuestions,loadFixedIncomeCards,loadFixedIncomeFormulas'],['src/pages/TopicPage.tsx',id],['src/components/lessons/LessonResources.tsx',id],['src/components/lessons/LessonInteractiveTools.tsx',id],['src/services/searchService.ts',id]])assert.ok((await readFile(file,'utf8')).includes(token),'Missing LM4 integration: '+file);
async function productionFiles(dir){const result=[];for(const entry of await readdir(dir,{withFileTypes:true})){const file=dir+'/'+entry.name;if(entry.isDirectory())result.push(...await productionFiles(file));else if(/\.tsx?$/.test(file)&&!/\.test\.tsx?$/.test(file))result.push(file)}return result}
for(const file of await productionFiles('src')){const text=await readFile(file,'utf8');assert.ok(!/\bimport\s+(?!\()[^;\n]*?\s+from\s*['"][^'"]*data\/(?:questions|flashcards|formulas)\/fixed-income-/.test(text),'Eager Fixed Income JSON import: '+file);assert.ok(!/\bimport\s+['"][^'"]*data\/(?:questions|flashcards|formulas)\/fixed-income-/.test(text),'Eager Fixed Income side-effect import: '+file)}
for(const [kind,count] of [['lesson',3],['example',9],['question',50],['flashcard',50],['formula',5],['exhibit',4],['tool',1]]){const a=await json(root+'/'+kind+'-audit.json');assert.equal(a.auditStatus,'verified');assert.equal(a.contentStatus,'content_verified');assert.equal(a.items.length,count);assert.ok(a.items.every(x=>x.result==='verified'))}
const reviewed=await json(root+'/question-audit.json');for(const q of questions){const a=reviewed.items.find(x=>x.id===q.id);assert.equal(a.verifiedAnswer,q.choices[q.correctChoiceIndex]);assert.equal(a.answerIndex,q.correctChoiceIndex);assert.ok(a.sourcePdfPage>=89&&a.sourcePdfPage<=116)}
const calculations=await json(root+'/independent-calculations.json');assert.equal(calculations.allPassed,true);assert.equal(calculations.examples.length,9);assert.ok(calculations.questionCalculations.length>=30);assert.equal(Number(calculations.examples[4].variationMargin),20105);assert.equal(Number(calculations.examples[5].signedRelease),-29895);assert.equal(Number(calculations.examples[6].positiveRateCashProfit),100);
const sourceNumbers=await json(root+'/official-numerical-audit.json');assert.equal(sourceNumbers.numberedEquations,3);assert.equal(sourceNumbers.items.length,14);assert.ok(sourceNumbers.items.every(x=>x.result==='verified'));
const sourceAudit=await json(root+'/official-source-audit.json');assert.equal(sourceAudit.title,source.officialModuleTitle);assert.deepEqual(sourceAudit.exactOutcomes,outcomes);assert.deepEqual(sourceAudit.pdfPages,[89,116]);assert.deepEqual(sourceAudit.printedPages,[79,106]);assert.equal(sourceAudit.allFreshPagesMatch,true);assert.equal(sourceAudit.allPagesRead,true);assert.equal(sourceAudit.freshPageCount,28);assert.equal(sourceAudit.sourceExhibits,10);
const limitations=await json(root+'/source-limitations.json');assert.equal(limitations.scannedPdfsUnreviewed,31);assert.equal(limitations.scannedPdfsVisuallyReviewed,0);assert.equal(limitations.sourceDiscrepancies.length,6);
const errata=await json(root+'/errata-review.json');assert.equal(errata.noticeIssueDate,'October 2026');assert.equal(errata.applied,true);assert.equal(errata.applicableCorrections.length,1);assert.equal(errata.applicableCorrections[0].curriculumPrintedPage,93);assert.equal(errata.applicableCorrections[0].published,'2026-07-28');
const secondary=await json(root+'/secondary-source-review.json');assert.equal(secondary.reviewedTextPages.length,11);assert.equal(secondary.actualBrandYear,2025);assert.equal(secondary.authority,false);
const year=await json(root+'/year-comparison.json');assert.deepEqual(year.materialChangedPdfPages,[102,109,110]);assert.deepEqual(year.layoutOnlyPdfPages,[90]);
const mock=await json(root+'/mock-coverage.json');for(const field of ['reviewedItems','mappedItems','acceptedItems','excludedItems','claimedVerifiedItems'])assert.equal(mock[field],0);
const inventory=await json(root+'/inventory-revalidation.json');assert.equal(inventory.records.length,218);assert.ok(inventory.records.every(x=>!x.contentChanged));
const hashes=await json(root+'/reviewed-asset-hashes.json');for(const [file,hash] of Object.entries(hashes.files))assert.equal(createHash('sha256').update(await readFile(file)).digest('hex'),hash,'Reverification needed: '+file);
const chapter=await json(root+'/chapter-exam-audit.json');assert.deepEqual(chapter.outcomeAllocation,[3,6,3]);assert.equal(chapter.questionCount,12);assert.equal(chapter.minutes,18);assert.equal(chapter.officialOnly,true);
for(const mutate of [q=>q.pop(),q=>q[0].id=q[1].id,q=>q[0].stem=q[1].stem,q=>q[0].supplementary=true,q=>q[0].officialLearningOutcome='unknown',q=>q[10].officialLearningOutcome=outcomes[0]]){const broken=structuredClone(questions);mutate(broken);assert.throws(()=>bank(broken,'stem'))}
console.log('FI-LM4 verified:3 exact LOS;40+10 questions/cards;4 new+1 reused formulas;9 examples;4 exhibits;1 repo lab;official erratum applied;independent keys/Decimal references and reviewed hashes;6 negative checks;no eager FI imports or mock/scan claims.');
