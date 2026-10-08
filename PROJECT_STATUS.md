
# CFA PASS SYSTEM — Project Status

## Current Version

**v1.11.0**

## Calculated Content Inventory

| Asset | Complete |
|---|---:|
| Quantitative Methods official modules | 11 of 11 represented |
| Quantitative Methods study lessons | 12 of 12 |
| Economics lessons | 8 of 8 verified and frozen |
| Financial Statement Analysis lessons | 12 of 12 verified and frozen |
| Corporate Issuers lessons | 7 of 7 verified and frozen; 22 of 22 LOS certified |
| Equity Investments lessons | 12 of 12 verified and frozen; 37 of 37 LOS certified |
| Original questions | 2,555 |
| Flashcards | 2,555 |
| Formula and metric cards | 397 |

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

Current development verification contains **604 passing tests across 100 test files**. The current production build's initial JavaScript is **954.43 kB** (172.18 kB gzip).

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

Official 2027 Fixed Income mapping is verified: 19 modules, 51 LOS, zero public lessons or other learning assets. Planned estimates: 819 official-target + 204 supplementary questions and flashcards, 193 examples, 63 formula candidates, 66 original exhibits and 19 tools. A 114-question comprehensive assessment is designed only. See `docs/FIXED_INCOME_2027_MAPPING.md`, `docs/FIXED_INCOME_2027_TARGET_MANIFEST.md` and `docs/FIXED_INCOME_RELEASE_PLAN.md`. Production and mathematical verification remain pending. Existing frozen subjects and learner progress are preserved. FI-LM1 requires a separately authorized sprint.
