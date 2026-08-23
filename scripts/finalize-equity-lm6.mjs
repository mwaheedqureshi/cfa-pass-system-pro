import {readFile,writeFile} from 'node:fs/promises';
const edits={
 'src/content/equityCurriculum.ts':[
  ["{id:'EQ-LM6',order:6,title:'Discounted Cash Flow (DCF) and Growth Models',studyLessonId:null,status:'pending'}","{id:'EQ-LM6',order:6,title:'Discounted Cash Flow (DCF) and Growth Models',studyLessonId:'equity-06-discounted-cash-flow-dcf-and-growth-models',status:'verified'}"],
  ["version:'1.10.5'","version:'1.10.6'"],["verifiedModuleCount:5","verifiedModuleCount:6"],["verifiedLosCount:14","verifiedLosCount:18"],["completionPercent:41.67","completionPercent:50"]
 ],
 'src/content/lessonManifest.ts':[
  ['{"id":"equity-05-introduction-to-equity-valuation","topicId":"equity-investments","title":"Introduction to Equity Valuation","filePath":"content/equity/05-introduction-to-equity-valuation.md","officialModuleTitle":"Introduction to Equity Valuation","officialModuleId":"EQ-LM5","estimatedMinutes":160,"difficulty":"Intermediate","order":5,"status":"available","questionSetId":"equity-05-introduction-to-equity-valuation","flashcardSetId":"equity-05-introduction-to-equity-valuation","formulaIds":["generalized-intrinsic-value-eq-05","scenario-weighted-value-eq-05","book-value-of-equity-eq-05","book-value-per-share-eq-05","market-capitalization-eq-05","price-to-book-eq-05","enterprise-value-eq-05","ev-multiple-eq-05","fcff-eq-05","fcfe-eq-05","price-to-earnings-eq-05","residual-income-value-eq-05"],"officialLearningOutcomes":["contrast price and value for an equity security","contrast the use of book value of equity, market capitalization, and enterprise value as indicators of intrinsic value","describe major categories of equity valuation models and explain their advantages and disadvantages"]},',
   '{"id":"equity-05-introduction-to-equity-valuation","topicId":"equity-investments","title":"Introduction to Equity Valuation","filePath":"content/equity/05-introduction-to-equity-valuation.md","officialModuleTitle":"Introduction to Equity Valuation","officialModuleId":"EQ-LM5","estimatedMinutes":160,"difficulty":"Intermediate","order":5,"status":"available","questionSetId":"equity-05-introduction-to-equity-valuation","flashcardSetId":"equity-05-introduction-to-equity-valuation","formulaIds":["generalized-intrinsic-value-eq-05","scenario-weighted-value-eq-05","book-value-of-equity-eq-05","book-value-per-share-eq-05","market-capitalization-eq-05","price-to-book-eq-05","enterprise-value-eq-05","ev-multiple-eq-05","fcff-eq-05","fcfe-eq-05","price-to-earnings-eq-05","residual-income-value-eq-05"],"officialLearningOutcomes":["contrast price and value for an equity security","contrast the use of book value of equity, market capitalization, and enterprise value as indicators of intrinsic value","describe major categories of equity valuation models and explain their advantages and disadvantages"]},\n{"id":"equity-06-discounted-cash-flow-dcf-and-growth-models","topicId":"equity-investments","title":"Discounted Cash Flow (DCF) and Growth Models","filePath":"content/equity/06-discounted-cash-flow-dcf-and-growth-models.md","officialModuleTitle":"Discounted Cash Flow (DCF) and Growth Models","officialModuleId":"EQ-LM6","estimatedMinutes":210,"difficulty":"Advanced","order":6,"status":"available","questionSetId":"equity-06-discounted-cash-flow-dcf-and-growth-models","flashcardSetId":"equity-06-discounted-cash-flow-dcf-and-growth-models","formulaIds":["ebitda-eq-06","residual-income-per-share-eq-06","constant-growth-valuation-eq-06","implied-growth-rate-eq-06","two-stage-growth-valuation-eq-06","sustainable-growth-rate-dividends-eq-06","sustainable-growth-rate-fcfe-eq-06","sustainable-growth-rate-fcff-eq-06","wacc-eq-06","fcff-equity-value-eq-06","preferred-stock-finite-maturity-eq-06","preferred-perpetuity-eq-06"],"officialLearningOutcomes":["contrast the inputs used in dividend discount, free cash flow to equity (FCFE), free cash flow to the firm (FCFF), and residual income models, and explain the process for using present value models to value equity","calculate and interpret the intrinsic value of an equity security based on present value models that assume constant cash flow growth or multistage cash flow growth","explain the shortcomings of constant and multistage cash flow growth assumptions in present value models","calculate the intrinsic value of a non-callable, non-convertible preferred stock and describe how contingency features affect intrinsic value"]},']
 ],
 'src/pages/PracticePage.tsx':[
  ["import equityQuestions05 from '../data/questions/equity-05-introduction-to-equity-valuation.json';","import equityQuestions05 from '../data/questions/equity-05-introduction-to-equity-valuation.json';\nimport equityQuestions06 from '../data/questions/equity-06-discounted-cash-flow-dcf-and-growth-models.json';"],
  ["const equity=[...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04,...equityQuestions05]","const equity=[...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04,...equityQuestions05,...equityQuestions06]"]
 ],
 'src/pages/FlashcardsPage.tsx':[
  ["import equityCards05 from '../data/flashcards/equity-05-introduction-to-equity-valuation.json';","import equityCards05 from '../data/flashcards/equity-05-introduction-to-equity-valuation.json';\nimport equityCards06 from '../data/flashcards/equity-06-discounted-cash-flow-dcf-and-growth-models.json';"],
  ["...equityCards01,...equityCards02,...equityCards03,...equityCards04,...equityCards05]","...equityCards01,...equityCards02,...equityCards03,...equityCards04,...equityCards05,...equityCards06]"]
 ],
 'src/pages/FormulaPage.tsx':[
  ["import equityFormulas05 from '../data/formulas/equity-05-introduction-to-equity-valuation.json';","import equityFormulas05 from '../data/formulas/equity-05-introduction-to-equity-valuation.json';\nimport equityFormulas06 from '../data/formulas/equity-06-discounted-cash-flow-dcf-and-growth-models.json';"],
  ["...equityFormulas03,...equityFormulas04,...equityFormulas05]","...equityFormulas03,...equityFormulas04,...equityFormulas05,...equityFormulas06]"]
 ],
 'src/hooks/useSearch.ts':[
  ["import equityFormulas05 from '../data/formulas/equity-05-introduction-to-equity-valuation.json';","import equityFormulas05 from '../data/formulas/equity-05-introduction-to-equity-valuation.json';\nimport equityCards06 from '../data/flashcards/equity-06-discounted-cash-flow-dcf-and-growth-models.json';\nimport equityQuestions06 from '../data/questions/equity-06-discounted-cash-flow-dcf-and-growth-models.json';\nimport equityFormulas06 from '../data/formulas/equity-06-discounted-cash-flow-dcf-and-growth-models.json';"],
  ["...equityFormulas03,...equityFormulas04,...equityFormulas05]","...equityFormulas03,...equityFormulas04,...equityFormulas05,...equityFormulas06]"],
  ["...equityCards01,...equityCards02,...equityCards03,...equityCards04,...equityCards05]","...equityCards01,...equityCards02,...equityCards03,...equityCards04,...equityCards05,...equityCards06]"],
  ["...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04,...equityQuestions05]","...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04,...equityQuestions05,...equityQuestions06]"]
 ],
 'src/components/lessons/LessonInteractiveTools.tsx':[
  ["const EquityValuationBuildingBlocksLab=load('EquityValuationBuildingBlocksLab');","const EquityValuationBuildingBlocksLab=load('EquityValuationBuildingBlocksLab');\nconst DcfGrowthPreferredValuationLab=load('DcfGrowthPreferredValuationLab');"],
  ["case'equity-05-introduction-to-equity-valuation':return <EquityValuationBuildingBlocksLab/>;","case'equity-05-introduction-to-equity-valuation':return <EquityValuationBuildingBlocksLab/>;\n  case'equity-06-discounted-cash-flow-dcf-and-growth-models':return <DcfGrowthPreferredValuationLab/>;"]
 ],
 'src/components/lessons/LessonResources.tsx':[
  ["'equity-01-equity-instrument-features','equity-02-equity-jurisdictions-classes-and-the-voting-process','equity-03-equity-issuance-and-trading','equity-04-sources-of-equity-returns','equity-05-introduction-to-equity-valuation'","'equity-01-equity-instrument-features','equity-02-equity-jurisdictions-classes-and-the-voting-process','equity-03-equity-issuance-and-trading','equity-04-sources-of-equity-returns','equity-05-introduction-to-equity-valuation','equity-06-discounted-cash-flow-dcf-and-growth-models'"]
 ],
 'src/content/lessonManifest.test.ts':[
  ['forty-four','forty-five'],['toHaveLength(44)','toHaveLength(45)']
 ],
 'src/pages/TopicPage.tsx':[
  ['41.67%</p><p className="muted mt-1">Only modules verified against the authoritative 2027 Equity curriculum are published. LM6 through LM12 remain pending.','50%</p><p className="muted mt-1">Only modules verified against the authoritative 2027 Equity curriculum are published. LM7 through LM12 remain pending.'],
  ['equity-05-introduction-to-equity-valuation&mode=chapter-exam">EQ-LM5 chapter exam','equity-06-discounted-cash-flow-dcf-and-growth-models&mode=chapter-exam">EQ-LM6 chapter exam'],
  ['equity-05-introduction-to-equity-valuation">EQ-LM5 flashcards','equity-06-discounted-cash-flow-dcf-and-growth-models">EQ-LM6 flashcards'],
  ['equity-05-introduction-to-equity-valuation">Open EQ-LM5 lesson','equity-06-discounted-cash-flow-dcf-and-growth-models">Open EQ-LM6 lesson']
 ],
 'scripts/validate-quant-mapping.mjs':[
  ["'EquityIssuanceVenueLiquidityLab','EquityReturnSourceLab','EquityValuationBuildingBlocksLab'","'EquityIssuanceVenueLiquidityLab','EquityReturnSourceLab','EquityValuationBuildingBlocksLab','DcfGrowthPreferredValuationLab'"]
 ],
 'src/services/equityInstrumentFeaturesContent.test.ts':[
  ["expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4','EQ-LM5']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(7);expect(equityProgress.completionPercent).toBe(41.67)",
   "expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4','EQ-LM5','EQ-LM6']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(6);expect(equityProgress.completionPercent).toBe(50)"],
  ["it('keeps LM1 verified as LM5 is published'","it('keeps LM1 verified as LM6 is published'"]
 ],
 'src/services/equityJurisdictionsVotingContent.test.ts':[
  ["expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4','EQ-LM5']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(7);expect(equityProgress.verifiedLosCount).toBe(14)",
   "expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4','EQ-LM5','EQ-LM6']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(6);expect(equityProgress.verifiedLosCount).toBe(18)"],
  ["it('preserves LM2 while LM5 is published'","it('preserves LM2 while LM6 is published'"]
 ],
 'package.json':[["\"version\":\"1.10.5\"","\"version\":\"1.10.6\""]]
};
for(const[p,reps]of Object.entries(edits)){let s=await readFile(p,'utf8');for(const[from,to]of reps){if(!s.includes(from))throw new Error(`${p}: missing ${JSON.stringify(from.slice(0,80))}`);s=s.replace(from,to)}await writeFile(p,s)}
console.log('LM6 integration edits complete.');
