import {readFile,writeFile} from 'node:fs/promises';
const edits={
 'src/content/equityCurriculum.ts':[
  ["{id:'EQ-LM4',order:4,title:'Sources of Equity Returns',studyLessonId:null,status:'pending'}","{id:'EQ-LM4',order:4,title:'Sources of Equity Returns',studyLessonId:'equity-04-sources-of-equity-returns',status:'verified'}"],
  ["version:'1.10.3'","version:'1.10.4'"],["verifiedModuleCount:3","verifiedModuleCount:4"],["verifiedLosCount:8","verifiedLosCount:11"],["completionPercent:25","completionPercent:33.33"]
 ],
 'src/content/lessonManifest.ts':[
  ['{"id":"equity-03-equity-issuance-and-trading","topicId":"equity-investments","title":"Equity Issuance and Trading","filePath":"content/equity/03-equity-issuance-and-trading.md","officialModuleTitle":"Equity Issuance and Trading","officialModuleId":"EQ-LM3","estimatedMinutes":150,"difficulty":"Intermediate","order":3,"status":"available","questionSetId":"equity-03-equity-issuance-and-trading","flashcardSetId":"equity-03-equity-issuance-and-trading","formulaIds":["bid-ask-spread-eq-03","bid-ask-spread-percent-eq-03","mid-market-price-eq-03","vwap-eq-03","market-float-eq-03","average-daily-volume-eq-03","turnover-ratio-eq-03"],"officialLearningOutcomes":["describe primary and secondary public equity markets and their functions","compare exchange, off-exchange, and over-the-counter equities trading","describe liquidity measures for a publicly listed security and calculate float and average daily volume","describe types of equity indexes"]},',
   '{"id":"equity-03-equity-issuance-and-trading","topicId":"equity-investments","title":"Equity Issuance and Trading","filePath":"content/equity/03-equity-issuance-and-trading.md","officialModuleTitle":"Equity Issuance and Trading","officialModuleId":"EQ-LM3","estimatedMinutes":150,"difficulty":"Intermediate","order":3,"status":"available","questionSetId":"equity-03-equity-issuance-and-trading","flashcardSetId":"equity-03-equity-issuance-and-trading","formulaIds":["bid-ask-spread-eq-03","bid-ask-spread-percent-eq-03","mid-market-price-eq-03","vwap-eq-03","market-float-eq-03","average-daily-volume-eq-03","turnover-ratio-eq-03"],"officialLearningOutcomes":["describe primary and secondary public equity markets and their functions","compare exchange, off-exchange, and over-the-counter equities trading","describe liquidity measures for a publicly listed security and calculate float and average daily volume","describe types of equity indexes"]},\n{"id":"equity-04-sources-of-equity-returns","topicId":"equity-investments","title":"Sources of Equity Returns","filePath":"content/equity/04-sources-of-equity-returns.md","officialModuleTitle":"Sources of Equity Returns","officialModuleId":"EQ-LM4","estimatedMinutes":135,"difficulty":"Intermediate","order":4,"status":"available","questionSetId":"equity-04-sources-of-equity-returns","flashcardSetId":"equity-04-sources-of-equity-returns","formulaIds":["ex-dividend-price-change-eq-04","price-return-no-dividend-eq-04","total-return-with-dividend-eq-04","reinvested-dividend-future-value-eq-04","reinvested-dividend-return-eq-04","equity-price-one-period-eq-04","equity-price-multiperiod-eq-04"],"officialLearningOutcomes":["describe features and uses of dividends, share repurchases, stock splits, and reverse stock splits","describe dividend payment chronology","calculate price and total return for equity securities"]},']
 ],
 'src/pages/PracticePage.tsx':[
  ["import equityQuestions03 from '../data/questions/equity-03-equity-issuance-and-trading.json';","import equityQuestions03 from '../data/questions/equity-03-equity-issuance-and-trading.json';\nimport equityQuestions04 from '../data/questions/equity-04-sources-of-equity-returns.json';"],
  ["const equity=[...equityQuestions01,...equityQuestions02,...equityQuestions03]","const equity=[...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04]"]
 ],
 'src/pages/FlashcardsPage.tsx':[
  ["import equityCards03 from '../data/flashcards/equity-03-equity-issuance-and-trading.json';","import equityCards03 from '../data/flashcards/equity-03-equity-issuance-and-trading.json';\nimport equityCards04 from '../data/flashcards/equity-04-sources-of-equity-returns.json';"],
  ["...equityCards01,...equityCards02,...equityCards03]","...equityCards01,...equityCards02,...equityCards03,...equityCards04]"]
 ],
 'src/pages/FormulaPage.tsx':[
  ["import equityFormulas03 from '../data/formulas/equity-03-equity-issuance-and-trading.json';","import equityFormulas03 from '../data/formulas/equity-03-equity-issuance-and-trading.json';\nimport equityFormulas04 from '../data/formulas/equity-04-sources-of-equity-returns.json';"],
  ["...corporateFormulas06,...equityFormulas03]","...corporateFormulas06,...equityFormulas03,...equityFormulas04]"]
 ],
 'src/hooks/useSearch.ts':[
  ["import equityFormulas03 from '../data/formulas/equity-03-equity-issuance-and-trading.json';","import equityFormulas03 from '../data/formulas/equity-03-equity-issuance-and-trading.json';\nimport equityCards04 from '../data/flashcards/equity-04-sources-of-equity-returns.json';\nimport equityQuestions04 from '../data/questions/equity-04-sources-of-equity-returns.json';\nimport equityFormulas04 from '../data/formulas/equity-04-sources-of-equity-returns.json';"],
  ["...equityFormulas03]","...equityFormulas03,...equityFormulas04]"],
  ["...equityCards01,...equityCards02,...equityCards03]","...equityCards01,...equityCards02,...equityCards03,...equityCards04]"],
  ["...equityQuestions01,...equityQuestions02,...equityQuestions03]","...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04]"]
 ],
 'src/components/lessons/LessonInteractiveTools.tsx':[
  ["const EquityIssuanceVenueLiquidityLab=load('EquityIssuanceVenueLiquidityLab');","const EquityIssuanceVenueLiquidityLab=load('EquityIssuanceVenueLiquidityLab');\nconst EquityReturnSourceLab=load('EquityReturnSourceLab');"],
  ["case'equity-03-equity-issuance-and-trading':return <EquityIssuanceVenueLiquidityLab/>;","case'equity-03-equity-issuance-and-trading':return <EquityIssuanceVenueLiquidityLab/>;\n  case'equity-04-sources-of-equity-returns':return <EquityReturnSourceLab/>;"]
 ],
 'src/components/lessons/LessonResources.tsx':[
  ["'equity-01-equity-instrument-features','equity-02-equity-jurisdictions-classes-and-the-voting-process','equity-03-equity-issuance-and-trading'","'equity-01-equity-instrument-features','equity-02-equity-jurisdictions-classes-and-the-voting-process','equity-03-equity-issuance-and-trading','equity-04-sources-of-equity-returns'"]
 ],
 'src/content/lessonManifest.test.ts':[
  ['toBe(42)','toBe(43)']
 ],
 'src/pages/TopicPage.tsx':[
  ['25%','33.33%'],['LM4 through LM12 remain pending.','LM5 through LM12 remain pending.'],
  ['equity-03-equity-issuance-and-trading&mode=chapter-exam">EQ-LM3 chapter exam','equity-04-sources-of-equity-returns&mode=chapter-exam">EQ-LM4 chapter exam'],
  ['equity-03-equity-issuance-and-trading">EQ-LM3 flashcards','equity-04-sources-of-equity-returns">EQ-LM4 flashcards'],
  ['equity-03-equity-issuance-and-trading">Open EQ-LM3 lesson','equity-04-sources-of-equity-returns">Open EQ-LM4 lesson']
 ],
 'scripts/validate-quant-mapping.mjs':[
  ["'EquityIssuanceVenueLiquidityLab'","'EquityIssuanceVenueLiquidityLab','EquityReturnSourceLab'"]
 ]
};
for(const[p,reps]of Object.entries(edits)){let s=await readFile(p,'utf8');for(const[from,to]of reps){if(!s.includes(from))throw new Error(`${p}: missing ${from}`);s=s.replace(from,to)}await writeFile(p,s)}
console.log('LM4 integration edits complete.');
