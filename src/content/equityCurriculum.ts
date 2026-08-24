export type OfficialEquityModule={id:string;order:number;title:string;studyLessonId:string|null;status:'verified'|'pending'};
export const officialEquityModules:OfficialEquityModule[]=[
 {id:'EQ-LM1',order:1,title:'Equity Instrument Features',studyLessonId:'equity-01-equity-instrument-features',status:'verified'},
 {id:'EQ-LM2',order:2,title:'Equity Jurisdictions, Classes, and the Voting Process',studyLessonId:'equity-02-equity-jurisdictions-classes-and-the-voting-process',status:'verified'},
 {id:'EQ-LM3',order:3,title:'Equity Issuance and Trading',studyLessonId:'equity-03-equity-issuance-and-trading',status:'verified'},
 {id:'EQ-LM4',order:4,title:'Sources of Equity Returns',studyLessonId:'equity-04-sources-of-equity-returns',status:'verified'},
 {id:'EQ-LM5',order:5,title:'Introduction to Equity Valuation',studyLessonId:'equity-05-introduction-to-equity-valuation',status:'verified'},
 {id:'EQ-LM6',order:6,title:'Discounted Cash Flow (DCF) and Growth Models',studyLessonId:'equity-06-discounted-cash-flow-dcf-and-growth-models',status:'verified'},
 {id:'EQ-LM7',order:7,title:'Relative Value Equity Valuation Approaches',studyLessonId:'equity-07-relative-value-equity-valuation-approaches',status:'verified'},
 {id:'EQ-LM8',order:8,title:'Financial Statement Forecasting in Equity Valuation',studyLessonId:'equity-08-financial-statement-forecasting-in-equity-valuation',status:'verified'},
 {id:'EQ-LM9',order:9,title:'Industry and Competitive Analysis',studyLessonId:'equity-09-industry-and-competitive-analysis',status:'verified'},
 {id:'EQ-LM10',order:10,title:'Company Analysis: Past, Present, and Future',studyLessonId:'equity-10-company-analysis-past-present-and-future',status:'verified'},
 {id:'EQ-LM11',order:11,title:'Equity Analyst Research Reports',studyLessonId:'equity-11-equity-analyst-research-reports',status:'verified'},
 {id:'EQ-LM12',order:12,title:'The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models',studyLessonId:'equity-12-the-capital-asset-pricing-model-market-model-and-other-factor-based-equity-models',status:'verified'}
];
export const officialEquityModuleCount=officialEquityModules.length;
export const verifiedOfficialEquityModules=officialEquityModules.filter(module=>module.status==='verified');
export const equityLessonIds=officialEquityModules.map(module=>module.studyLessonId).filter((id):id is string=>id!==null);
export const officialEquityModuleForLesson=(lessonId:string)=>officialEquityModules.find(module=>module.studyLessonId===lessonId);
export const equityProgress={version:'1.10.13',status:'verified-and-content-frozen' as const,officialModuleCount:12,verifiedModuleCount:12,officialLosCount:37,verifiedLosCount:37,completionPercent:100.0};
