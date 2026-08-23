import {readFile,writeFile} from 'node:fs/promises';
const edits={
 'src/content/equityCurriculum.ts':[
  ["{id:'EQ-LM5',order:5,title:'Introduction to Equity Valuation',studyLessonId:null,status:'pending'}","{id:'EQ-LM5',order:5,title:'Introduction to Equity Valuation',studyLessonId:'equity-05-introduction-to-equity-valuation',status:'verified'}"],
  ["version:'1.10.4'","version:'1.10.5'"],["verifiedModuleCount:4","verifiedModuleCount:5"],["verifiedLosCount:11","verifiedLosCount:14"],["completionPercent:33.33","completionPercent:41.67"]
 ],
 'src/content/lessonManifest.ts':[
  ['{"id":"equity-04-sources-of-equity-returns","topicId":"equity-investments","title":"Sources of Equity Returns","filePath":"content/equity/04-sources-of-equity-returns.md","officialModuleTitle":"Sources of Equity Returns","officialModuleId":"EQ-LM4","estimatedMinutes":135,"difficulty":"Intermediate","order":4,"status":"available","questionSetId":"equity-04-sources-of-equity-returns","flashcardSetId":"equity-04-sources-of-equity-returns","formulaIds":["ex-dividend-price-change-eq-04","price-return-no-dividend-eq-04","total-return-with-dividend-eq-04","reinvested-dividend-future-value-eq-04","reinvested-dividend-return-eq-04","equity-price-one-period-eq-04","equity-price-multiperiod-eq-04"],"officialLearningOutcomes":["describe features and uses of dividends, share repurchases, stock splits, and reverse stock splits","describe dividend payment chronology","calculate price and total return for equity securities"]},',
   '{"id":"equity-04-sources-of-equity-returns","topicId":"equity-investments","title":"Sources of Equity Returns","filePath":"content/equity/04-sources-of-equity-returns.md","officialModuleTitle":"Sources of Equity Returns","officialModuleId":"EQ-LM4","estimatedMinutes":135,"difficulty":"Intermediate","order":4,"status":"available","questionSetId":"equity-04-sources-of-equity-returns","flashcardSetId":"equity-04-sources-of-equity-returns","formulaIds":["ex-dividend-price-change-eq-04","price-return-no-dividend-eq-04","total-return-with-dividend-eq-04","reinvested-dividend-future-value-eq-04","reinvested-dividend-return-eq-04","equity-price-one-period-eq-04","equity-price-multiperiod-eq-04"],"officialLearningOutcomes":["describe features and uses of dividends, share repurchases, stock splits, and reverse stock splits","describe dividend payment chronology","calculate price and total return for equity securities"]},\n{"id":"equity-05-introduction-to-equity-valuation","topicId":"equity-investments","title":"Introduction to Equity Valuation","filePath":"content/equity/05-introduction-to-equity-valuation.md","officialModuleTitle":"Introduction to Equity Valuation","officialModuleId":"EQ-LM5","estimatedMinutes":160,"difficulty":"Intermediate","order":5,"status":"available","questionSetId":"equity-05-introduction-to-equity-valuation","flashcardSetId":"equity-05-introduction-to-equity-valuation","formulaIds":["generalized-intrinsic-value-eq-05","scenario-weighted-value-eq-05","book-value-of-equity-eq-05","book-value-per-share-eq-05","market-capitalization-eq-05","price-to-book-eq-05","enterprise-value-eq-05","ev-multiple-eq-05","fcff-eq-05","fcfe-eq-05","price-to-earnings-eq-05","residual-income-value-eq-05"],"officialLearningOutcomes":["contrast price and value for an equity security","contrast the use of book value of equity, market capitalization, and enterprise value as indicators of intrinsic value","describe major categories of equity valuation models and explain their advantages and disadvantages"]},']
 ],
 'src/pages/PracticePage.tsx':[
  ["import equityQuestions04 from '../data/questions/equity-04-sources-of-equity-returns.json';","import equityQuestions04 from '../data/questions/equity-04-sources-of-equity-returns.json';\nimport equityQuestions05 from '../data/questions/equity-05-introduction-to-equity-valuation.json';"],
  ["const equity=[...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04]","const equity=[...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04,...equityQuestions05]"]
 ],
 'src/pages/FlashcardsPage.tsx':[
  ["import equityCards04 from '../data/flashcards/equity-04-sources-of-equity-returns.json';","import equityCards04 from '../data/flashcards/equity-04-sources-of-equity-returns.json';\nimport equityCards05 from '../data/flashcards/equity-05-introduction-to-equity-valuation.json';"],
  ["...equityCards01,...equityCards02,...equityCards03,...equityCards04]","...equityCards01,...equityCards02,...equityCards03,...equityCards04,...equityCards05]"]
 ],
 'src/pages/FormulaPage.tsx':[
  ["import equityFormulas04 from '../data/formulas/equity-04-sources-of-equity-returns.json';","import equityFormulas04 from '../data/formulas/equity-04-sources-of-equity-returns.json';\nimport equityFormulas05 from '../data/formulas/equity-05-introduction-to-equity-valuation.json';"],
  ["...equityFormulas03,...equityFormulas04]","...equityFormulas03,...equityFormulas04,...equityFormulas05]"]
 ],
 'src/hooks/useSearch.ts':[
  ["import equityFormulas04 from '../data/formulas/equity-04-sources-of-equity-returns.json';","import equityFormulas04 from '../data/formulas/equity-04-sources-of-equity-returns.json';\nimport equityCards05 from '../data/flashcards/equity-05-introduction-to-equity-valuation.json';\nimport equityQuestions05 from '../data/questions/equity-05-introduction-to-equity-valuation.json';\nimport equityFormulas05 from '../data/formulas/equity-05-introduction-to-equity-valuation.json';"],
  ["...equityFormulas03,...equityFormulas04]","...equityFormulas03,...equityFormulas04,...equityFormulas05]"],
  ["...equityCards01,...equityCards02,...equityCards03,...equityCards04]","...equityCards01,...equityCards02,...equityCards03,...equityCards04,...equityCards05]"],
  ["...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04]","...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04,...equityQuestions05]"]
 ],
 'src/components/lessons/LessonInteractiveTools.tsx':[
  ["const EquityReturnSourceLab=load('EquityReturnSourceLab');","const EquityReturnSourceLab=load('EquityReturnSourceLab');\nconst EquityValuationBuildingBlocksLab=load('EquityValuationBuildingBlocksLab');"],
  ["case'equity-04-sources-of-equity-returns':return <EquityReturnSourceLab/>;","case'equity-04-sources-of-equity-returns':return <EquityReturnSourceLab/>;\n  case'equity-05-introduction-to-equity-valuation':return <EquityValuationBuildingBlocksLab/>;"]
 ],
 'src/components/lessons/LessonResources.tsx':[
  ["'equity-01-equity-instrument-features','equity-02-equity-jurisdictions-classes-and-the-voting-process','equity-03-equity-issuance-and-trading','equity-04-sources-of-equity-returns'","'equity-01-equity-instrument-features','equity-02-equity-jurisdictions-classes-and-the-voting-process','equity-03-equity-issuance-and-trading','equity-04-sources-of-equity-returns','equity-05-introduction-to-equity-valuation'"]
 ],
 'src/content/lessonManifest.test.ts':[
  ['forty-three','forty-four'],['toHaveLength(43)','toHaveLength(44)']
 ],
 'src/pages/TopicPage.tsx':[
  ['33.33%</p><p className="muted mt-1">Only modules verified against the authoritative 2027 Equity curriculum are published. LM5 through LM12 remain pending.','41.67%</p><p className="muted mt-1">Only modules verified against the authoritative 2027 Equity curriculum are published. LM6 through LM12 remain pending.'],
  ['equity-04-sources-of-equity-returns&mode=chapter-exam">EQ-LM4 chapter exam','equity-05-introduction-to-equity-valuation&mode=chapter-exam">EQ-LM5 chapter exam'],
  ['equity-04-sources-of-equity-returns">EQ-LM4 flashcards','equity-05-introduction-to-equity-valuation">EQ-LM5 flashcards'],
  ['equity-04-sources-of-equity-returns">Open EQ-LM4 lesson','equity-05-introduction-to-equity-valuation">Open EQ-LM5 lesson']
 ],
 'scripts/validate-quant-mapping.mjs':[
  ["'EquityIssuanceVenueLiquidityLab','EquityReturnSourceLab'","'EquityIssuanceVenueLiquidityLab','EquityReturnSourceLab','EquityValuationBuildingBlocksLab'"]
 ],
 'src/services/equityInstrumentFeaturesContent.test.ts':[
  ["expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(8);expect(equityProgress.completionPercent).toBe(33.33)",
   "expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4','EQ-LM5']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(7);expect(equityProgress.completionPercent).toBe(41.67)"],
  ["it('keeps LM1 verified as LM4 is published'","it('keeps LM1 verified as LM5 is published'"]
 ],
 'src/services/equityJurisdictionsVotingContent.test.ts':[
  ["expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(8);expect(equityProgress.verifiedLosCount).toBe(11)",
   "expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4','EQ-LM5']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(7);expect(equityProgress.verifiedLosCount).toBe(14)"],
  ["it('preserves LM2 while LM4 is published'","it('preserves LM2 while LM5 is published'"]
 ],
 'package.json':[["\"version\":\"1.10.4\"","\"version\":\"1.10.5\""]]
};
for(const[p,reps]of Object.entries(edits)){let s=await readFile(p,'utf8');for(const[from,to]of reps){if(!s.includes(from))throw new Error(`${p}: missing ${JSON.stringify(from.slice(0,80))}`);s=s.replace(from,to)}await writeFile(p,s)}
console.log('LM5 integration edits complete.');
