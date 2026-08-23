# Curriculum status

## Quantitative Methods

Quantitative Methods is **VERIFIED AND CONTENT-FROZEN** for the official CFA Level I 2027 structure. Official mapping, source pages, formulas, examples, questions, flashcards, tools, chapter exams, comprehensive assessment behavior, and progress migration have passed v1.6.6 certification.

| Official module | Study lesson | Status |
|---|---|---|
| LM1 Returns of Financial Assets and Instruments | `quant-returns-01` | Fully verified |
| LM2 Types of Financial Returns | `quant-returns-02` | Fully verified |
| LM3 Benchmarking Returns | `quant-benchmarking-03` | Fully verified |
| LM4 The Time Value of Money in Finance | `quant-tvm-04` | Fully verified |
| LM5 Statistical Characteristics of Asset Returns | `quant-statistics-05` | Fully verified |
| LM6 Statistical Distributions for Financial Asset Prices and Returns | `quant-probability-06` | Fully verified |
| LM7 Estimation and Hypothesis Testing | `quant-sampling-08` (A); `quant-hypothesis-09` (B) | Fully verified; counted once |
| LM8 The Return and Risk of a Financial Portfolio | `quant-distributions-07` | Fully verified |
| LM9 Simulation of Financial Asset Prices and Returns | `quant-simulation-11` | Fully verified |
| LM10 Applications of Simple Linear Regression in Finance | `quant-regression-10` | Fully verified |
| LM11 Introduction to Financial Data Science | `quant-data-ai-12` | Fully verified |

Final Quantitative inventory: 545 official and 10 supplementary questions; 545 official and 10 supplementary flashcards; 155 official and 10 supplementary formulas; 27 registered tools. Supplementary LM11 model-evaluation material is excluded from official assessments.

Future Quantitative changes are limited to verified defects, official curriculum changes, mathematical corrections, accessibility fixes, and security or compatibility fixes.

## Economics

Economics is **VERIFIED AND CONTENT-FROZEN** for the official CFA Level I 2027 structure, effective v1.7.9. All 8 official modules were individually produced and content-verified across v1.7.1-v1.7.8, then certified together in v1.7.9: a fresh recursive two-pass library rescan found zero new or changed sources; a cross-module terminology and FX-notation review found no contradictions across all 8 lessons; question/flashcard/formula/graph/tool audits were recomputed directly from the shipped datasets; all 8 chapter exams and a new 60-question comprehensive assessment (balanced across all 8 modules) were verified; and mock coverage was consolidated (74 mapped items across 2025-2026). See `docs/ECONOMICS_VERIFICATION_SUMMARY.md` for the full certification record.

- **ECO-LM1 (The Firm and Market Structures)** is content-verified against the official 2027 source, with 45 official and 15 supplementary questions, 45 official and 15 supplementary flashcards, 12 formulas, and 3 registered interactive tools (Supply, Cost, and Market Structure Explorer; Breakeven and Shutdown Explorer; Concentration Measure Explorer). The lesson keeps its stable ID, `economics-firm-market-01`.
- **ECO-LM2 (Understanding Business Cycles)** is content-verified against the official 2027 source (confirmed a word-for-word zero-change carryover from the 2026 curriculum), with 40 official and 10 supplementary questions, 40 official and 10 supplementary flashcards, 4 formulas, and 2 registered interactive tools (Business Cycle Indicator Timeline; Credit Cycle Explorer). The lesson uses the planned stable ID from the v1.7.0 target manifest, `economics-02-understanding-business-cycles`.
- **ECO-LM3 (Fiscal Policy)** is content-verified against the official 2027 source (body text and worked examples identical to 2026, aside from an exhibit-numbering shift), with 40 official and 10 supplementary questions, 40 official and 10 supplementary flashcards, 7 formulas, and 2 registered interactive tools (Fiscal Multiplier Explorer; Fiscal Policy Stance Comparator). The lesson uses the planned stable ID from the v1.7.0 target manifest, `economics-03-fiscal-policy`.
- **ECO-LM4 (Monetary Policy)** is content-verified against the official 2027 source (no exhibit-numbering shift; two small genuine factual updates versus 2026), with 45 official and 10 supplementary questions, 45 official and 10 supplementary flashcards, 2 formulas, and 2 registered interactive tools (Monetary Transmission Explorer; Central Bank Targeting Comparator). The lesson uses the planned stable ID from the v1.7.0 target manifest, `economics-04-monetary-policy`.
- **ECO-LM5 (Introduction to Geopolitics)** is content-verified against the official 2027 source (52-page module, the longest Economics module produced so far, with no exhibit-numbering shift and no substantive 2026->2027 change), with 40 official and 10 supplementary questions, 40 official and 10 supplementary flashcards, 0 formulas (source-verified: the official reading contains no explicit symbolic formula), and 1 registered interactive tool (Geopolitical Risk Scenario Map). The lesson uses the planned stable ID from the v1.7.0 target manifest, `economics-05-introduction-to-geopolitics`. This module covers a politically sensitive subject; content was authored strictly from the official source's own descriptive, non-judgmental framing, and a secondary provider's unsourced current-events political framing was identified and excluded.

- **ECO-LM6 (International Trade)** is content-verified against the official 2027 source (zero substantive 2026->2027 content change), with 35 official and 10 supplementary questions, 35 official and 10 supplementary flashcards, 4 formulas, and 2 registered interactive tools (Trade Restriction Welfare Diagram; Trading Bloc Comparator). The lesson uses the planned stable ID from the v1.7.0 target manifest, `economics-06-international-trade`.
- **ECO-LM7 (Capital Flows and the FX Market)** is content-verified against the official 2027 source (38-page module, the longest Economics module produced so far, effectively zero substantive 2026->2027 content change aside from one confirmed terminology update), with 45 official and 10 supplementary questions, 45 official and 10 supplementary flashcards, 5 formulas, and 1 registered interactive tool (FX Quote and Regime Explorer). The lesson uses the planned stable ID from the v1.7.0 target manifest, `economics-07-capital-flows-and-the-fx-market`. Given this module's high sensitivity to currency-quotation-direction errors, the lesson opens with a dedicated, explicit notation-convention section, and every calculation states its A/B (price/base) convention consistently.

- **ECO-LM8 (Exchange Rate Calculations)** is content-verified against the official 2027 source (20-page module, PDF pp. 259-278, of which pp. 275-278 are the book-wide Economics glossary rather than module content; zero substantive 2026->2027 content difference), with 35 official and 10 supplementary questions, 35 official and 10 supplementary flashcards, 8 formulas (matching its mapping-stage target exactly — the only Economics module requiring no downward formula-count revision), and 1 registered interactive tool (Cross-Rate and Forward-Rate Calculator). The lesson uses the planned stable ID from the v1.7.0 target manifest, `economics-08-exchange-rate-calculations`. This module preserves the identical A/B (price/base) currency-quotation convention established in ECO-LM7 without restatement, adding only a generic f/d (foreign/domestic) relabeling for the arbitrage-relationship derivation. Independent recalculation of every worked example caught and corrected a hedged-return arbitrage formula-direction error before release; see `KNOWN_ISSUES.md` KI-L09.

All 8 official Economics modules — ECO-LM1 through ECO-LM8 — are content-verified and the topic is content-frozen as of v1.7.9. Final Economics inventory: 325 official and 85 supplementary questions; 325 official and 85 supplementary flashcards; 42 official formulas; 14 registered tools; 8 chapter exams; a 60-question comprehensive assessment. Supplementary material is excluded from official assessments.

Future Economics changes are limited to verified defects, official curriculum changes, mathematical corrections, accessibility fixes, and security or compatibility fixes.

## Corporate Issuers

Corporate Issuers is **VERIFIED AND CONTENT-FROZEN** as of v1.9.8: 7 of 7 official modules and 22 of 22 LOS (100%). CI-LM1 through CI-LM6 remain verified. CI-LM7, **Business Models**, is verified against the official 2027 source (PDF pp. 221–250; printed pp. 213–242) across both LOS. LM7 contains 35 official-target plus 10 supplementary questions and flashcards, 12 original worked examples, 10 original synthesis exhibits, zero new formulas, and one registered tool. All 12 provisional mocks were audited: 9 accepted and 3 rejected. Aggregate certification confirms 360 questions and flashcards (285 official/75 supplementary each), 10 formulas, 13 tools, and 46 accepted mocks from 77 audited candidates.

| Module | Stable lesson ID | Status |
|---|---|---|
| CI-LM1 Organizational Forms, Corporate Issuer Features, and Ownership | `corporate-issuers-01-organizational-forms-corporate-issuer-features-and-ownership` | Verified |
| CI-LM2 Investors and Other Stakeholders | `corporate-issuers-02-investors-and-other-stakeholders` | Verified |
| CI-LM3 Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits | `corporate-issuers-03-corporate-governance-conflicts-mechanisms-risks-and-benefits` | Verified |
| CI-LM4 Working Capital and Liquidity | `corporate-issuers-04-working-capital-and-liquidity` | Verified |
| CI-LM5 Capital Investments and Capital Allocation | `corporate-issuers-05-capital-investments-and-capital-allocation` | Verified v1.9.5 |
| CI-LM6 Capital Structure | `corporate-issuers-06-capital-structure` | Verified v1.9.6 |
| CI-LM7 Business Models | `corporate-issuers-07-business-models` | Verified v1.9.7 |

## Financial Statement Analysis

Financial Statement Analysis is **VERIFIED AND CONTENT-FROZEN** for the official CFA Level I 2027 structure as of v1.8.12. All 12 official modules and all 53 LOS passed aggregate lesson, assessment, formula, tool, search, chapter-exam, progress, and reachability certification. Final inventory: 475 official plus 120 supplementary questions and flashcards, 110 formulas/metrics, 21 tools, and 12 chapter exams. This status applies only to FSA, not the entire Level I platform.

- **FSA-LM1 (Introduction to Financial Statement Analysis)** is content-verified against the official 2027 source (PDF pp.15-48 of a 518-page volume; zero substantive 2026->2027 content difference, confirmed via a dedicated line-by-line comparison), with 35 official and 10 supplementary questions, 35 official and 10 supplementary flashcards, 0 formulas (source-verified: the official reading contains no symbolic formula or numeric worked calculation), and 1 registered interactive tool (Financial Statement Analysis Framework Navigator). The lesson uses the planned stable ID from the v1.8.0 target manifest, `fsa-01-introduction-to-financial-statement-analysis`.
- **FSA-LM2 (Analyzing Income Statements)** is content-verified against the official 2027 source (PDF pp.49-102 of a 518-page volume; zero substantive 2026->2027 content difference), with 50 official and 10 supplementary questions, 50 official and 10 supplementary flashcards, 10 formulas (matching the mapping-stage target exactly by count, with an honest reconciliation of the placeholder category labels — see `KNOWN_ISSUES.md` KI-L15), and 2 registered interactive tools (Income Statement EPS Explorer, Revenue and Expense Recognition Classifier). EPS mechanics received deliberately extensive coverage (8 of 25 worked examples, 16 of 50 official questions) per the explicit EPS-calculation-safety priority, including full sequential most-dilutive-first complex-capital-structure testing. The lesson uses the planned stable ID from the v1.8.0 target manifest, `fsa-02-analyzing-income-statements`.
- **FSA-LM3 (Analyzing Balance Sheets)** is content-verified against the official 2027 source (PDF pp.103-134 of a 518-page volume; zero substantive 2026->2027 content difference, confirmed via a direct normalized diff), with 40 official and 10 supplementary questions (evenly balanced 8/2 across all 5 LOS), 40 official and 10 supplementary flashcards, 9 formulas (an organic overage over the 6-formula mapping-stage target, since the official source's own Exhibit 13 individually names 7 distinct balance-sheet ratios — see `KNOWN_ISSUES.md` KI-L17), and 2 registered interactive tools (Common-Size Statement Builder, Financial Instrument and Intangible Disclosure Explorer). Answer positions were balanced via a deterministic round-robin assignment at generation time, avoiding the post-hoc correction FSA-LM2 required (KI-L16). The lesson uses the planned stable ID from the v1.8.0 target manifest, `fsa-03-analyzing-balance-sheets`.

| Official module | Future study lesson | Status |
|---|---|---|
| FSA-LM1 Introduction to Financial Statement Analysis | `fsa-01-introduction-to-financial-statement-analysis` | Verified |
| FSA-LM2 Analyzing Income Statements | `fsa-02-analyzing-income-statements` | Verified |
| FSA-LM3 Analyzing Balance Sheets | `fsa-03-analyzing-balance-sheets` | Verified |
| FSA-LM4 Analyzing Statements of Cash Flows I | `fsa-04-analyzing-statements-of-cash-flows-i` | Verified v1.8.4 |
| FSA-LM5 Analyzing Statements of Cash Flows II | `fsa-05-analyzing-statements-of-cash-flows-ii` | Verified v1.8.5 |
| FSA-LM6 Analysis of Inventories | `fsa-06-analysis-of-inventories` | Verified v1.8.6 |
| FSA-LM7 Analysis of Long-Term Assets | `fsa-07-analysis-of-long-term-assets` | Verified v1.8.7 |
| FSA-LM6 Analysis of Inventories | `fsa-06-analysis-of-inventories` | Mapped |
| FSA-LM7 Analysis of Long-Term Assets | `fsa-07-analysis-of-long-term-assets` | Mapped |
| FSA-LM8 Topics in Long-Term Liabilities and Equity | `fsa-08-topics-in-long-term-liabilities-and-equity` | Verified v1.8.8 |
| FSA-LM9 Analysis of Income Taxes | `fsa-09-analysis-of-income-taxes` | Verified v1.8.9 |
| FSA-LM10 Financial Reporting Quality | `fsa-10-financial-reporting-quality` | Verified v1.8.10 |
| FSA-LM11 Financial Analysis Techniques | `fsa-11-financial-analysis-techniques` | Verified v1.8.11 |
| FSA-LM12 Introduction to Financial Statement Modeling | `fsa-12-introduction-to-financial-statement-modeling` | Verified v1.8.12 |

The official 2027 FSA source (`FSA 2027.pdf`, 518 pages) was directly extracted and confirmed to have exactly 12 modules, identical in count, title, order, and page anchors to the 2026 edition, with word-for-word identical learning outcomes across all 12 modules — essentially no substantive 2026->2027 change. Secondary providers (Schweser, IFT, FinTree, Zell, CFA Premium) and the local mock library were surveyed for future production planning; see `docs/FSA_2027_TARGET_MANIFEST.md`, `docs/FSA_INTERACTIVE_PLAN.md`, `docs/FSA_ASSESSMENT_PLAN.md`, and `docs/FSA_RELEASE_PLAN.md`. The local 2027 Schweser FSA volume remains scanned/image-only and was not consulted for content (`KNOWN_ISSUES.md` KI-L11); the 2026 mock exams' FSA coverage count is a disclosed partial lower bound pending OCR tooling (KI-L12).

FSA-LM1 delivers 1 registered interactive tool and 0 formulas against 12 official modules total; final FSA-LM1 inventory: 35 official and 10 supplementary questions; 35 official and 10 supplementary flashcards; 0 official formulas (honest downward revision, see `KNOWN_ISSUES.md` KI-L14); 1 registered tool; 1 chapter exam.

FSA-LM2 delivers 2 registered interactive tools and 10 formulas against 12 official modules total; final FSA-LM2 inventory: 50 official and 10 supplementary questions; 50 official and 10 supplementary flashcards; 10 official formulas (count matches the mapping-stage target exactly, category labels honestly reconciled, see `KNOWN_ISSUES.md` KI-L15); 2 registered tools; 1 chapter exam.

FSA-LM3 delivers 2 registered interactive tools and 9 formulas against 12 official modules total; final FSA-LM3 inventory: 40 official and 10 supplementary questions; 40 official and 10 supplementary flashcards; 9 official formulas (an organic overage over the 6-formula mapping-stage target, see `KNOWN_ISSUES.md` KI-L17); 2 registered tools; 1 chapter exam. FSA completion after v1.8.3: 3 of 12 official modules verified.

FSA-LM4 adds 45 official + 10 supplementary questions and flashcards, 8 formulas, 10 original exhibits, and 2 tools. FSA completion after v1.8.4: **4 of 12 (33.3%)**.

FSA-LM5 adds 35 official + 10 supplementary questions and flashcards, 16 formulas/metrics, 7 original exhibits, and 1 tool. FSA completion after v1.8.5: **5 of 12 (41.7%)**.

FSA-LM6 adds 40 official + 10 supplementary questions and flashcards, 8 formulas, 8 original exhibits, and 2 tools. FSA completion after v1.8.6: **6 of 12 (50%)**.

FSA-LM7 adds 35 official + 10 supplementary questions and flashcards, 13 formulas/metrics, 8 original exhibits, and 1 tool. FSA completion after v1.8.7: **7 of 12 (58.3%)**.

FSA-LM8 adds 35 official + 10 supplementary questions and flashcards, 11 formulas/metrics, 8 original exhibits, and 2 tools. FSA completion after v1.8.8: **8 of 12 (66.7%)**.

FSA-LM9 adds 30 official + 10 supplementary questions and flashcards, 8 formulas/metrics, 8 original exhibits, and 2 tools. FSA completion after v1.8.9: **9 of 12 (75.0%)**.

FSA-LM11 adds 55 official + 10 supplementary questions and flashcards, 20 LM11-owned formulas/metrics, 12 original exhibits, and 2 tools. FSA completion after v1.8.11: **11 of 12 (91.7%)**.

Next release: **FSA Module Production Sprint 12 — FSA-LM12**.

## Other topics

## Equity Investments

Equity Investments is mapped exclusively from the official CFA Level I 2027 Equity source across 12 modules and 37 LOS. EQ-LM1 and EQ-LM2 remain preserved and verified. EQ-LM3, **Equity Issuance and Trading**, is verified in v1.10.3 against PDF pp. 55–84 (printed pp. 47–76). LM3 contains 43 official-target plus 12 supplementary questions and matching flashcards, 8 original worked examples, 11 original exhibits, 7 source-supported formulas, one tested lab, and one chapter exam. EQ-LM4, **Sources of Equity Returns**, is verified in v1.10.4 against PDF pp. 85–113 (printed pp. 75–103). LM4 contains 40 official-target plus 10 supplementary questions and matching flashcards, 8 original worked examples, 8 original exhibits, 7 source-supported formulas (ex-dividend price-change decomposition, no-dividend and dividend-inclusive holding-period return, reinvested-dividend future value and return, one-period and multi-period equity price), one tested lab, and one chapter exam. Every worked-example figure (e.g., the -4.62%/-2.55%/-1.17%/-0.90% ex-dividend decomposition and the EUR52.27 multi-period price) was independently recalculated against the official source's own numbers. EQ-LM5, **Introduction to Equity Valuation**, is verified in v1.10.5 against PDF pp. 115–154 (printed pp. 105–144). LM5 contains 40 official-target plus 10 supplementary questions and matching flashcards, 10 original worked examples, 7 original exhibits, 12 source-supported formulas (generalized intrinsic value, scenario-weighted value, book value of equity and per share, market capitalization, price-to-book, enterprise value, EV multiple, FCFF, FCFE, price-to-earnings, and residual income), one tested lab, and one chapter exam. The 12-formula count is an organic overage over the "discovery only" mapping-stage placeholder because the source names 12 genuinely distinct, separately testable relationships (see `KNOWN_ISSUES.md` KI-L26). Every worked-example figure sourced from the official text (e.g., the EUR26.59/EUR25.76 scenario-weighted values, the 4.75/4.00 price-to-book comparison, and the 1,350/9.00 enterprise-value and EV/EBITDA figures) was independently recalculated and matches. EQ-LM6, **Discounted Cash Flow (DCF) and Growth Models**, is verified in v1.10.6 against PDF pp. 155–217 (printed pp. 145–207), the largest Equity module to date at 63 printed pages. LM6 contains 52 official-target plus 13 supplementary questions and matching flashcards, 10 original worked examples, 6 original exhibits, 12 source-supported formulas (EBITDA reconciliation, residual income per share, constant growth valuation, implied growth rate, two-stage growth valuation, sustainable growth rate for dividends/FCFE/FCFF, WACC, the FCFF-to-equity value bridge, and finite-maturity and perpetual preferred stock value), one tested lab, and one chapter exam. Every worked-example figure sourced from the official text (e.g., the 66.67/66.78 constant- and two-stage-growth per-share values, the 4.5%/12.0%/12.0% sustainable growth rates by cash flow metric, the 10.56% WACC, and the 993.56/968.75 finite-maturity/perpetual preferred values) was independently recalculated and matches; the new lab component's own unit tests reproduce each figure. EQ-LM7, **Relative Value Equity Valuation Approaches**, is verified in v1.10.7 against PDF pp. 219–280 (printed pp. 209–270), a 62-printed-page module comparable in size to LM6. LM7 contains 52 official-target plus 13 supplementary questions and matching flashcards, 11 original worked examples, 4 original exhibits, 10 source-supported formulas (justified P/B, PEG ratio, equity value with PVGO, PVGO ratio, justified trailing P/E, justified P/S, justified EV/EBITDA, the value-to-book ratio and its justified return-on-capital form, and the justified trailing dividend yield), one tested lab, and one chapter exam. Every worked-example figure sourced from the official text (e.g., the 3.0 justified P/B, the 40% PVGO ratio, the 16.48/9.16/28.00 justified-P/E sensitivities, the 4.25 justified EV/EBITDA, the 1.11 justified value-to-book, and the 4.85% justified dividend yield) was independently recalculated and matches; a slip caught during that recalculation (a mis-transcribed intermediate present value in the terminal-value-via-multiple worked example) was corrected before commit — see `KNOWN_ISSUES.md` KI-L31. EQ-LM8, **Financial Statement Forecasting in Equity Valuation**, is verified in v1.10.8 against PDF pp. 281–345 (printed pp. 271–335), the largest Equity module to date at 65 printed pages. LM8 contains 48 official-target plus 12 supplementary questions and matching flashcards, 8 original worked examples, 4 original exhibits, 7 source-supported formulas (disaggregated FCFF from NOPAT and net investment, the regression-based line-item forecast, financing needs, start-up/growth valuation via a target ROI, the ROI-IRR relationship, pre-money valuation, and fractional ownership), one tested lab, and one chapter exam. Every worked-example figure was independently recalculated and matches (e.g., NOPAT/FCFF of 30/20, the 166.7 start-up valuation and 51.3% implied IRR, the 62.0 distress-weighted value, and the 252.4 disaggregated-forecast equity value); the formula count is intentionally smaller than LM6 or LM7's because most of LM8's other equations reuse formulas already delivered in LM4–LM7 rather than introducing new relationships — see `KNOWN_ISSUES.md` KI-L32. Equity completion is **8 of 12 modules (66.67%)** and 25 of 37 LOS. EQ-LM9 through EQ-LM12 remain pending; the topic is not frozen.

| Official module | Study lesson | Status |
|---|---|---|
| EQ-LM1 Equity Instrument Features | `equity-01-equity-instrument-features` | Verified v1.10.1 |
| EQ-LM2 Equity Jurisdictions, Classes, and the Voting Process | `equity-02-equity-jurisdictions-classes-and-the-voting-process` | Verified v1.10.2 |
| EQ-LM3 Equity Issuance and Trading | `equity-03-equity-issuance-and-trading` | Verified v1.10.3 |
| EQ-LM4 Sources of Equity Returns | `equity-04-sources-of-equity-returns` | Verified v1.10.4 |
| EQ-LM5 Introduction to Equity Valuation | `equity-05-introduction-to-equity-valuation` | Verified v1.10.5 |
| EQ-LM6 Discounted Cash Flow (DCF) and Growth Models | `equity-06-discounted-cash-flow-dcf-and-growth-models` | Verified v1.10.6 |
| EQ-LM7 Relative Value Equity Valuation Approaches | `equity-07-relative-value-equity-valuation-approaches` | Verified v1.10.7 |
| EQ-LM8 Financial Statement Forecasting in Equity Valuation | `equity-08-financial-statement-forecasting-in-equity-valuation` | Verified v1.10.8 |
| EQ-LM9–EQ-LM12 | Not created | Pending |

All other topics remain pending official mapping.
