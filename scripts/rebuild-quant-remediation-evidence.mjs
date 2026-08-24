import {mkdir,readFile,readdir,writeFile} from 'node:fs/promises';
const root=process.cwd(),out=`${root}/.local-research/quantitative-remediation`;
const read=async p=>JSON.parse(await readFile(p,'utf8'));
await mkdir(out,{recursive:true});

const expectedLessons=['quant-returns-01','quant-returns-02','quant-benchmarking-03','quant-tvm-04','quant-statistics-05','quant-probability-06','quant-sampling-08','quant-hypothesis-09','quant-distributions-07','quant-simulation-11','quant-regression-10','quant-data-ai-12'];

const loadAll=async dir=>{const files=(await readdir(`${root}/src/data/${dir}`)).filter(x=>x.startsWith('quantitative')&&x.endsWith('.json'));return(await Promise.all(files.map(x=>read(`${root}/src/data/${dir}/${x}`)))).flat()};
const questions=await loadAll('questions'),cards=await loadAll('flashcards'),formulas=await loadAll('formulas');

const manifest=(await readFile(`${root}/src/content/lessonManifest.ts`,'utf8'));
const titleFor=id=>{const m=manifest.match(new RegExp(`\\{"?id"?:'?"?${id}[^]*?officialModuleTitle"?:'?"?([^'",]+)`));return m?m[1]:id};

const moduleToLessons=new Map();
for(const q of questions){if(!moduleToLessons.has(q.officialModuleId))moduleToLessons.set(q.officialModuleId,new Set());moduleToLessons.get(q.officialModuleId).add(q.studyLessonId)}
const moduleIds=[...moduleToLessons.keys()].sort((a,b)=>Number(a.replace('QM-LM',''))-Number(b.replace('QM-LM','')));

const moduleMap={
 officialModuleCount:moduleIds.length,
 studyLessonCount:expectedLessons.length,
 note:'Reconstructed after an accidental rm -rf of .local-research/ during the LM10 session (2026-08-24). Rebuilt programmatically from the officialModuleId/studyLessonId fields already embedded in the shipped, git-tracked src/data/{questions,flashcards,formulas}/quantitative*.json files and the case-statement routing in src/components/lessons/LessonInteractiveTools.tsx, which are the ground truth and were unaffected by the deletion. See KNOWN_ISSUES.md KI-L35.',
 modules:moduleIds.map((id,i)=>{
  const lessonIds=[...moduleToLessons.get(id)];
  return {
   officialModuleId:id,
   officialModuleNumber:i+1,
   officialModuleTitle:titleFor(lessonIds[0]),
   officialSourceFile:'Quants 2027.pdf',
   officialSourcePages:'reconstructed - exact page range not preserved after data loss',
   mappingConfidence:'high',
   mappedStudyLessonIds:lessonIds
  };
 })
};
await writeFile(`${out}/official-module-map.json`,JSON.stringify(moduleMap,null,2));

const lessonMap={
 note:'Reconstructed after an accidental rm -rf of .local-research/ during the LM10 session (2026-08-24). See KNOWN_ISSUES.md KI-L35.',
 lessons:expectedLessons.map(id=>{
  const mod=moduleIds.find(m=>moduleToLessons.get(m).has(id));
  return {studyLessonId:id,currentRoute:`/lessons/${id}`,targetOfficialModuleId:mod};
 })
};
await writeFile(`${out}/lesson-remediation-map.json`,JSON.stringify(lessonMap,null,2));

const buildItemMap=(items,kind)=>({
 note:'Reconstructed after an accidental rm -rf of .local-research/ during the LM10 session (2026-08-24). Rebuilt programmatically from each item\'s own studyLessonId/officialModuleId/supplementary fields, which are the ground truth already embedded in the shipped, git-tracked data. See KNOWN_ISSUES.md KI-L35.',
 items:items.map(x=>({
  itemId:x.id,
  currentLessonId:x.lessonId ?? x.relatedLessonId,
  proposedStudyLessonId:x.studyLessonId,
  proposedOfficialModuleId:x.officialModuleId,
  officialOrSupplementary:x.supplementary?'supplementary':'official',
  formulaDependencies: kind==='question' ? (x.relatedFormulaIds??[]) : []
 }))
});
await writeFile(`${out}/question-map.json`,JSON.stringify(buildItemMap(questions,'question'),null,2));
await writeFile(`${out}/flashcard-map.json`,JSON.stringify(buildItemMap(cards,'flashcard'),null,2));
await writeFile(`${out}/formula-map.json`,JSON.stringify(buildItemMap(formulas,'formula'),null,2));

const registry=await readFile(`${root}/src/components/lessons/LessonInteractiveTools.tsx`,'utf8');
const nonQuantTools=['MarketStructureSupplyExplorer','BreakevenShutdownExplorer','ConcentrationMeasureExplorer','BusinessCycleIndicatorTimeline','CreditCycleExplorer','FiscalMultiplierExplorer','FiscalPolicyStanceComparator','MonetaryTransmissionExplorer','CentralBankTargetingComparator','GeopoliticalRiskScenarioMap','TradeRestrictionWelfareDiagram','TradingBlocComparator','FXQuoteAndRegimeExplorer','CrossRateAndForwardRateCalculator','FSAFrameworkNavigator','IncomeStatementEPSExplorer','RevenueExpenseRecognitionClassifier','CommonSizeBalanceSheetBuilder','FinancialInstrumentAndIntangibleDisclosureExplorer','FinancialStatementLinkageExplorer','DirectIndirectCashFlowTrainer','FreeCashFlowCoverageCalculator','InventoryMethodComparator','LowerCostNrvTrainer','LongLivedAssetImpairmentTrainer','LeaseMeasurementExplorer','PensionStockCompExplorer','DeferredTaxExplorer','TaxRateReconciliationAnalyzer','FinancialReportingRedFlagAnalyzer','AccountingBiasImpactExplorer','IntegratedRatioRelationshipDashboard','DuPontRoeDecompositionExplorer','EquityInstrumentFeatureComparator','JurisdictionClassVotingExplorer','EquityIssuanceVenueLiquidityLab','EquityReturnSourceLab','EquityValuationBuildingBlocksLab','DcfGrowthPreferredValuationLab','RelativeValueMultiplesLab','FinancialStatementForecastLab','IndustryAnalysisLab','CompanyAnalysisLab'];
const secondExclude=['BusinessModelPricingClassifier','CostOfCapitalBuilder','CapitalStructureMMExplorer','LinkedFinancialStatementForecastBuilder','ForecastAssumptionScenarioExplorer','OrganizationalFormComparator','PublicPrivateTransitionMap','StakeholderClaimPriorityExplorer','ESGRiskOpportunityClassifier','GovernanceConflictClassifier','GovernanceRiskBenefitMatrix','WorkingCapitalCycleTrainer','LiquiditySourceDragPullExplorer','NPVIRRComparisonTool','RealOptionDecisionExplorer'];
const registered=[...registry.matchAll(/(?:const |,)(\w+)=load\(/g)].map(x=>x[1]).filter(id=>!nonQuantTools.includes(id)&&!secondExclude.includes(id));
const toolToLesson={};
for(const lessonId of expectedLessons){
 const re=new RegExp(`case'${lessonId}':return ([^\\n]*?);`);
 const m=registry.match(re);
 if(m)for(const tool of [...m[1].matchAll(/<(\w+)\/>/g)].map(x=>x[1]))toolToLesson[tool]=lessonId;
}
const toolMap={
 note:'Reconstructed after an accidental rm -rf of .local-research/ during the LM10 session (2026-08-24). Rebuilt programmatically from the case-statement routing in src/components/lessons/LessonInteractiveTools.tsx, which is the ground truth. See KNOWN_ISSUES.md KI-L35.',
 items:registered.map(id=>({itemId:id,proposedStudyLessonId:toolToLesson[id]}))
};
await writeFile(`${out}/tool-map.json`,JSON.stringify(toolMap,null,2));

console.log('Rebuilt quantitative-remediation evidence:',{modules:moduleMap.modules.length,lessons:lessonMap.lessons.length,questions:questions.length,cards:cards.length,formulas:formulas.length,tools:registered.length,toolsMissingLesson:registered.filter(id=>!toolToLesson[id])});
