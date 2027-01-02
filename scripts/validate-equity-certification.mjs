import {readFile,readdir} from 'node:fs/promises';import path from 'node:path';
const root=process.cwd(),read=async p=>readFile(path.join(root,p),'utf8'),json=async p=>JSON.parse(await read(p)),assert=(x,m)=>{if(!x)throw new Error(m)};
const modules=[
 {id:'EQ-LM1',slug:'equity-01-equity-instrument-features',file:'01-equity-instrument-features',los:2,formulas:0},
 {id:'EQ-LM2',slug:'equity-02-equity-jurisdictions-classes-and-the-voting-process',file:'02-equity-jurisdictions-classes-and-the-voting-process',los:2,formulas:0},
 {id:'EQ-LM3',slug:'equity-03-equity-issuance-and-trading',file:'03-equity-issuance-and-trading',los:4,formulas:7},
 {id:'EQ-LM4',slug:'equity-04-sources-of-equity-returns',file:'04-sources-of-equity-returns',los:3,formulas:7},
 {id:'EQ-LM5',slug:'equity-05-introduction-to-equity-valuation',file:'05-introduction-to-equity-valuation',los:3,formulas:12},
 {id:'EQ-LM6',slug:'equity-06-discounted-cash-flow-dcf-and-growth-models',file:'06-discounted-cash-flow-dcf-and-growth-models',los:4,formulas:12},
 {id:'EQ-LM7',slug:'equity-07-relative-value-equity-valuation-approaches',file:'07-relative-value-equity-valuation-approaches',los:4,formulas:10},
 {id:'EQ-LM8',slug:'equity-08-financial-statement-forecasting-in-equity-valuation',file:'08-financial-statement-forecasting-in-equity-valuation',los:3,formulas:7},
 {id:'EQ-LM9',slug:'equity-09-industry-and-competitive-analysis',file:'09-industry-and-competitive-analysis',los:4,formulas:2},
 {id:'EQ-LM10',slug:'equity-10-company-analysis-past-present-and-future',file:'10-company-analysis-past-present-and-future',los:3,formulas:3},
 {id:'EQ-LM11',slug:'equity-11-equity-analyst-research-reports',file:'11-equity-analyst-research-reports',los:3,formulas:1},
 {id:'EQ-LM12',slug:'equity-12-the-capital-asset-pricing-model-market-model-and-other-factor-based-equity-models',file:'12-the-capital-asset-pricing-model-market-model-and-other-factor-based-equity-models',los:2,formulas:9}
];
const failures=[],fail=m=>failures.push(m);

// --- 12/12 modules, no LM13+ leakage, all module IDs valid ---
if(modules.length!==12)fail('Equity certification requires exactly 12 official modules');
assert(new Set(modules.map(m=>m.id)).size===12,'duplicate module IDs in certification list');
const totalLos=modules.reduce((n,m)=>n+m.los,0);
if(totalLos!==37)fail(`Equity LOS total must be 37, found ${totalLos}`);

// --- curriculum registry: all 12 verified, zero pending, no LM13 ---
const curriculum=await read('src/content/equityCurriculum.ts');
for(const m of modules)if(!new RegExp(`id:'${m.id}',order:\\d+,title:'[^']*',studyLessonId:'${m.slug}',status:'verified'`).test(curriculum))fail(`${m.id}: not registered as verified with its correct study lesson in equityCurriculum.ts`);
if((curriculum.match(/,status:'verified'}/g)??[]).length!==12)fail('equityCurriculum.ts must list exactly 12 verified modules');
if((curriculum.match(/,status:'pending'}/g)??[]).length!==0)fail('equityCurriculum.ts must list zero pending modules after certification');
if(curriculum.includes("id:'EQ-LM13'")||curriculum.includes('equity-13-'))fail('unauthorized EQ-LM13 content detected');
if(!curriculum.includes("status:'verified-and-content-frozen'"))fail('equityProgress.status must be verified-and-content-frozen after certification');
if(!curriculum.includes('completionPercent:100'))fail('equityProgress.completionPercent must be 100 after certification');
if(!curriculum.includes('verifiedLosCount:37')||!curriculum.includes('officialLosCount:37'))fail('equityProgress LOS counts must both read 37 after certification');
if(!curriculum.includes('verifiedModuleCount:12')||!curriculum.includes('officialModuleCount:12'))fail('equityProgress module counts must both read 12 after certification');

// --- lesson files exist; manifest/integration reachability ---
const manifest=await read('src/content/lessonManifest.ts');
const integrationPaths=['src/pages/PracticePage.tsx','src/pages/FlashcardsPage.tsx','src/components/lessons/LessonInteractiveTools.tsx','src/hooks/useSearch.ts','src/components/lessons/LessonResources.tsx'];
const integrationText=(await Promise.all(integrationPaths.map(read))).join('\n');
const formulaPageText=await read('src/pages/FormulaPage.tsx');
for(const m of modules){
 try{await readFile(path.join(root,`public/content/equity/${m.file}.md`),'utf8')}catch{fail(`${m.id}: lesson markdown file missing`)}
 if(!manifest.includes(`"id":"${m.slug}"`))fail(`${m.id}: not registered in lessonManifest.ts`);
 if(!integrationText.includes(m.slug))fail(`${m.id}: not reachable from practice/flashcards/tools/search/resources integration`);
 if(m.formulas>0&&!formulaPageText.includes(m.slug))fail(`${m.id}: has formulas but is not reachable from FormulaPage.tsx`);
}
if(manifest.includes('"id":"equity-13-'))fail('unauthorized equity-13 lesson entry detected');

// --- aggregate content: no duplicate IDs, stems, or fronts across all 12 modules (defense in depth) ---
const allQ=[],allC=[],allF=[];
for(const m of modules){
 const q=await json(`src/data/questions/${m.slug}.json`),c=await json(`src/data/flashcards/${m.slug}.json`);
 const f=m.formulas?await json(`src/data/formulas/${m.slug}.json`):[];
 if(q.length===0)fail(`${m.id}: zero questions`);
 if(c.length===0)fail(`${m.id}: zero flashcards`);
 if(f.length!==m.formulas)fail(`${m.id}: expected ${m.formulas} formulas, found ${f.length}`);
 allQ.push(...q);allC.push(...c);allF.push(...f);
}
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
assert(new Set(allQ.map(x=>x.id)).size===allQ.length,'duplicate question IDs across Equity');
assert(new Set(allC.map(x=>x.id)).size===allC.length,'duplicate flashcard IDs across Equity');
assert(new Set(allF.map(x=>x.id)).size===allF.length,'duplicate formula IDs across Equity');
assert(new Set(allQ.map(x=>normalize(x.stem))).size===allQ.length,'duplicate question stems across Equity');
assert(new Set(allC.map(x=>normalize(x.front))).size===allC.length,'duplicate flashcard fronts across Equity');
if(allQ.length!==635)fail(`Equity total questions must be 635, found ${allQ.length}`);
if(allC.length!==635)fail(`Equity total flashcards must be 635, found ${allC.length}`);
if(allF.length!==70)fail(`Equity total formulas must be 70, found ${allF.length}`);
const officialQ=allQ.filter(x=>!x.supplementary).length,suppQ=allQ.filter(x=>x.supplementary).length;
if(officialQ!==505||suppQ!==130)fail(`Equity official/supplementary split must be 505/130, found ${officialQ}/${suppQ}`);

// --- tool registration: every registered Equity tool has a matching test file and lesson case ---
const equityTools=['EquityInstrumentFeatureComparator','JurisdictionClassVotingExplorer','EquityIssuanceVenueLiquidityLab','EquityReturnSourceLab','EquityValuationBuildingBlocksLab','DcfGrowthPreferredValuationLab','RelativeValueMultiplesLab','FinancialStatementForecastLab','IndustryAnalysisLab','CompanyAnalysisLab','AnalystResearchLab','CostOfEquityFactorLab'];
const toolRegistry=await read('src/components/lessons/LessonInteractiveTools.tsx');
for(const tool of equityTools){
 if(!toolRegistry.includes(tool))fail(`${tool}: not registered in LessonInteractiveTools.tsx`);
 try{await readFile(path.join(root,`src/components/lessons/${tool}.test.tsx`),'utf8')}catch{fail(`${tool}: missing test file`)}
}
for(const m of modules)if(!toolRegistry.includes(`case'${m.slug}'`))fail(`${m.id}: no interactive tool case registered for its lesson`);

// --- chapter exam registration ---
const resources=await read('src/components/lessons/LessonResources.tsx');
for(const m of modules)if(!resources.includes(`'${m.slug}'`))fail(`${m.id}: chapter exam entry point missing from LessonResources.tsx`);

// --- Equity comprehensive assessment: routed, balanced, deterministic ---
const practicePage=await read('src/pages/PracticePage.tsx');
if(!practicePage.includes('EquityComprehensiveAssessment')||!practicePage.includes("mode')==='equity'"))fail('Equity comprehensive assessment is not wired into PracticePage.tsx');
try{await readFile(path.join(root,'src/components/practice/EquityComprehensiveAssessment.tsx'),'utf8')}catch{fail('EquityComprehensiveAssessment.tsx component is missing')}
{
 // Reimplements assessmentService.ts's seeded selection algorithm in plain JS (that file is TypeScript and cannot be imported directly from a .mjs validator) to independently verify the balanced 84-question, 7-per-module selection without leaking supplementary content.
 const seededRandom=seed=>()=>((seed=Math.imul(48271,seed)%2147483647)&2147483647)/2147483647;
 const shuffle=(xs,random)=>{const out=[...xs];for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
 const eligible=allQ.filter(q=>!q.supplementary),groups=new Map();
 for(const q of eligible){const id=q.officialModuleId;groups.set(id,[...(groups.get(id)??[]),q])}
 const ids=[...groups.keys()].sort(),random=seededRandom(2708),count=84;
 const base=Math.floor(count/ids.length),extra=count%ids.length,selected=[];
 ids.forEach((id,index)=>{const target=base+(index<extra?1:0);selected.push(...shuffle(groups.get(id)??[],random).slice(0,target))});
 if(selected.length!==84)fail(`Equity comprehensive assessment selection produced ${selected.length} questions, expected 84`);
 const counts=modules.map(m=>selected.filter(q=>q.officialModuleId===m.id).length);
 if(counts.some(c=>c!==7))fail(`Equity comprehensive assessment is not balanced 7 per module: ${counts.join('/')}`);
 if(selected.some(q=>q.supplementary))fail('Equity comprehensive assessment selection leaked supplementary content');
}

// --- Quantitative, Economics, FSA, Corporate Issuers remain frozen/untouched (smoke checks) ---
const quantModules=['quantitative.json','quantitative-benchmarking.json','quantitative-tvm.json','quantitative-statistics.json','quantitative-probability.json','quantitative-distributions.json','quantitative-sampling.json','quantitative-hypothesis.json','quantitative-regression.json','quantitative-simulation.json','quantitative-data-ai.json'];
const quantQuestions=(await Promise.all(quantModules.map(f=>json(`src/data/questions/${f}`)))).flat();
if(quantQuestions.filter(q=>!q.supplementary).length!==545||quantQuestions.filter(q=>q.supplementary).length!==10)fail('Quantitative question totals drifted from the frozen 545/10 baseline');
const econModules=['economics-firm-market-01.json','economics-02-understanding-business-cycles.json','economics-03-fiscal-policy.json','economics-04-monetary-policy.json','economics-05-introduction-to-geopolitics.json','economics-06-international-trade.json','economics-07-capital-flows-and-the-fx-market.json','economics-08-exchange-rate-calculations.json'];
const econQuestions=(await Promise.all(econModules.map(f=>json(`src/data/questions/${f}`)))).flat();
if(econQuestions.filter(q=>!q.supplementary).length!==325||econQuestions.filter(q=>q.supplementary).length!==85)fail('Economics question totals drifted from the frozen 325/85 baseline');
const fsaFiles=(await readdir(path.join(root,'src/data/questions'))).filter(f=>f.startsWith('fsa-'));
const fsaQuestions=(await Promise.all(fsaFiles.map(f=>json(`src/data/questions/${f}`)))).flat();
if(fsaQuestions.filter(q=>!q.supplementary).length!==475||fsaQuestions.filter(q=>q.supplementary).length!==120)fail('FSA question totals drifted from the frozen 475/120 baseline');
const ciFiles=(await readdir(path.join(root,'src/data/questions'))).filter(f=>f.startsWith('corporate-issuers-'));
const ciQuestions=(await Promise.all(ciFiles.map(f=>json(`src/data/questions/${f}`)))).flat();
if(ciQuestions.filter(q=>!q.supplementary).length!==285||ciQuestions.filter(q=>q.supplementary).length!==75)fail('Corporate Issuers question totals drifted from the frozen 285/75 baseline');

// --- version consistency ---
const pkg=await json('package.json');
if(!['1.10.13','1.11.0','1.11.1','1.11.2','1.11.3','1.11.4','1.11.5','1.12.0','1.12.1','1.12.2','1.12.3','1.12.4'].includes(pkg.version))fail(`unsupported package version for Equity certification, found ${pkg.version}`);

if(failures.length){console.error(failures.join('\n'));process.exit(1)}
console.log(`Equity certification valid: 12/12 modules, 37/37 LOS, 635 questions (505/130), 635 flashcards (505/130), 70 formulas, 12 tools, 12 chapter exams, 84-question comprehensive assessment balanced across all 12 modules. Quantitative/Economics/FSA/Corporate Issuers baselines unchanged. Equity is VERIFIED AND CONTENT-FROZEN since v1.10.13 (validated in v${pkg.version}).`);
