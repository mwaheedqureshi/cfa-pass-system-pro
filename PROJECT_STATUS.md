
# CFA PASS SYSTEM — Project Status

## Current Version

**v1.11.2**

## Calculated Content Inventory

| Asset | Complete |
|---|---:|
| Quantitative Methods official modules | 11 of 11 represented |
| Quantitative Methods study lessons | 12 of 12 |
| Economics lessons | 8 of 8 verified and frozen |
| Financial Statement Analysis lessons | 12 of 12 verified and frozen |
| Corporate Issuers lessons | 7 of 7 verified and frozen; 22 of 22 LOS certified |
| Fixed Income lessons | 2 of 19 verified; 4 of 51 LOS; not frozen |
| Equity Investments lessons | 12 of 12 verified and frozen; 37 of 37 LOS certified |
| Original questions | 2,645 |
| Flashcards | 2,645 |
| Formula and metric cards | 400 |

Quantitative Methods, Economics, Financial Statement Analysis, Corporate Issuers, and Equity Investments are all verified and content-frozen. Corporate Issuers is aggregate-certified at 7 of 7 modules and 22 of 22 LOS (100%).

Equity Investments is aggregate-certified and VERIFIED AND CONTENT-FROZEN as of v1.10.13, at 12 of 12 official modules (100%) and all 37 official LOS. EQ-LM1 through EQ-LM12 are verified.

## v1.6.0 Features

- Simulation Methods and Python, Data Science, and Artificial Intelligence lessons.
- Seven new local interactive learning tools.
- Quantitative topic completion analytics derived from content and progress.
- Persistent, timed 90-question assessment balanced across 11 official modules; LM7 covers both study subdivisions.
- Module and confidence breakdowns plus incorrect-answer review.

## Testing and Build

The v1.6.0 suite contains **89 passing tests across 18 test files**, covering calculations, invalid inputs, seeded simulation, bootstrap inference, ML metrics, balanced assessment selection and scoring, persistence, search, and component behavior.

The production build retains local route, dataset, and tool chunks. Initial JavaScript is **274.91 kB** (86.32 kB gzip), and no bundle-size warning is introduced.

Current v1.11.2 validation: npm run check passed (exit 0). 778 tests across 122 files; lint 0 errors and 122 existing warnings. Initial JavaScript 2,339.99 kB / 323.68 kB gzip. Bundle comparison and lazy tool sizes: docs/RELEASE_NOTES_v1.11.2.md.

## Release History

| Version | Summary |
|---|---|
| v1.0.0–v1.4.0 | Professional engine and Quantitative Methods Modules 1–8 |
| v1.5.0 | Hypothesis Testing and Correlation and Regression |
| v1.5.1 | Professional quality audit and stabilization |
| v1.6.0 | Completed Quantitative Methods with Simulation, Data Science and AI, topic analytics, and comprehensive assessment |

## Current Limitations

- Modules 9–12 use authorized independent scope statements.
- Progress and assessment state remain local to one browser/device.
- Simulations are educational simplified models, not forecasts or recommendations.
- Generative AI tools are scenario-based and make no live API calls.
- Two high-severity React Router advisories require a breaking forced dependency change.

## Historical development notes (v1.7.1)

- Economics Module 1, **The Firm and Market Structures**, is implemented with authorized 2027 curriculum mapping.
- The next unfinished official 2027 chapter is Economics Module 2, **Understanding Business Cycles**.


## Fixed Income mapping milestone v1.11.0

At v1.11.0, official 2027 Fixed Income mapping established 19 modules and 51 LOS with no production assets. The estimates remain 819 official-target + 204 supplementary questions/cards, 193 examples, 63 formula candidates, 66 exhibits and 19 tools. The 114-question comprehensive assessment remains planned for separate aggregate authorization.

## Fixed Income LM1 release v1.11.1

Fixed Income v1.11.1 publishes and independently verifies **FI-LM1 — Fixed-Income Instrument Features**, PDF 13–32 / printed 3–22 of the official 2027 source. **1/19 modules (5.26%) and 2/51 LOS** are verified; the topic is not content-frozen. LM1 contains 32 official-target + 8 supplementary original questions and matching flashcards, 6 worked examples, 3 original exhibits, zero new formula records, one instrument/covenant classifier and a 12-question, 18-minute chapter exam drawing six questions per LOS. Search, practice, flashcards, Formula Explorer’s zero-record explanation, progress, notes and bookmarks are integrated. LM2–LM19 remain mapping-only. No mock questions were reviewed or mapped; 31 PDFs without text remain unreviewed. The 2027 negative pledge correction is incorporated; LM1 source arithmetic, yield-scenario and boundary wording inconsistencies are recorded in `KNOWN_ISSUES.md`. All five previously frozen subjects retain their certification and published assets. See `docs/RELEASE_NOTES_v1.11.1.md`. FI-LM2 requires separate authorization.

## Fixed Income LM2 release v1.11.2

FI-LM2 **Fixed-Income Cash Flows and Types** is independently verified against official 2027 PDF33–63 / printed23–53. Fixed Income now has **2/19 modules (10.53%) and 4/51 LOS** verified; 17 modules remain mapping-only, with no topic freeze. Stable lesson: fixed-income-02-fixed-income-cash-flows-and-types.

LM2 contains 40 official-target + 10 supplementary questions and matching atomic cards; official LOS 30/10, supplementary 7/3; 10 original worked examples; 4 original exhibits; 3 new formula records plus unchanged reused loan-payment-04; one lazy cash-flow/contingency explorer; and a persistent 12-question, 18-minute or untimed chapter exam drawing 9/3 per LOS, with confidence and outcome review. Search, practice, recall, formulas, progress, notes, bookmarks and statistics are integrated; publication never marks a learner complete.

All source numerical examples and original numeric scenarios were recalculated independently. Six source inconsistency groups and IFT's CoCo-trigger conflict are resolved using explicit original terms; see KI-L42. Two-pass revalidation found no changed or added files among 218 sources. No mock items were reviewed/mapped; 31 textless PDFs remain visually unreviewed. Private evidence remains ignored. LM1 and five frozen subjects retain public learning assets unchanged. See docs/RELEASE_NOTES_v1.11.2.md. LM3 requires separate authorization.
