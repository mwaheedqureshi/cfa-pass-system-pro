export type OfficialFixedIncomeModule={id:string;order:number;title:string;studyLessonId:string|null;status:"verified"|"pending"};
export const officialFixedIncomeModules:OfficialFixedIncomeModule[]=[
  {
    "id": "FI-LM1",
    "order": 1,
    "title": "Fixed-Income Instrument Features",
    "studyLessonId": "fixed-income-01-fixed-income-instrument-features",
    "status": "verified"
  },
  {
    "id": "FI-LM2",
    "order": 2,
    "title": "Fixed-Income Cash Flows and Types",
    "studyLessonId": "fixed-income-02-fixed-income-cash-flows-and-types",
    "status": "verified"
  },
  {
    "id": "FI-LM3",
    "order": 3,
    "title": "Fixed-Income Issuance and Trading",
    "studyLessonId": "fixed-income-03-fixed-income-issuance-and-trading",
    "status": "verified"
  },
  {
    "id": "FI-LM4",
    "order": 4,
    "title": "Fixed-Income Markets for Corporate Issuers",
    "studyLessonId": "fixed-income-04-fixed-income-markets-for-corporate-issuers",
    "status": "verified"
  },
  {
    "id": "FI-LM5",
    "order": 5,
    "title": "Fixed-Income Markets for Government Issuers",
    "studyLessonId": "fixed-income-05-fixed-income-markets-for-government-issuers",
    "status": "verified"
  },
  {
    "id": "FI-LM6",
    "order": 6,
    "title": "Fixed-Income Bond Valuation: Prices and Yields",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM7",
    "order": 7,
    "title": "Yield and Yield Spread Measures for Fixed-Rate Bonds",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM8",
    "order": 8,
    "title": "Yield and Yield Spread Measures for Floating-Rate Instruments",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM9",
    "order": 9,
    "title": "The Term Structure of Interest Rates: Spot, Par, and Forward Curves",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM10",
    "order": 10,
    "title": "Interest Rate Risk and Return",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM11",
    "order": 11,
    "title": "Yield-Based Bond Duration Measures and Properties",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM12",
    "order": 12,
    "title": "Yield-Based Bond Convexity and Portfolio Properties",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM13",
    "order": 13,
    "title": "Curve-Based and Empirical Fixed-Income Risk Measures",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM14",
    "order": 14,
    "title": "Credit Risk",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM15",
    "order": 15,
    "title": "Credit Analysis for Government Issuers",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM16",
    "order": 16,
    "title": "Credit Analysis for Corporate Issuers",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM17",
    "order": 17,
    "title": "Fixed-Income Securitization",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM18",
    "order": 18,
    "title": "Asset-Backed Security (ABS) Instrument and Market Features",
    "studyLessonId": null,
    "status": "pending"
  },
  {
    "id": "FI-LM19",
    "order": 19,
    "title": "Mortgage-Backed Security (MBS) Instrument and Market Features",
    "studyLessonId": null,
    "status": "pending"
  }
];
export const fixedIncomeLessonIds=officialFixedIncomeModules.flatMap(m=>m.studyLessonId?[m.studyLessonId]:[]);
export const fixedIncomeProgress={version:"1.11.5",status:"partially-verified" as const,officialModuleCount:19,verifiedModuleCount:5,officialLosCount:51,verifiedLosCount:12,completionPercent:500/19};
