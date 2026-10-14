# v1.11.5 — Fixed Income LM5 production and independent verification

**Fixed-Income Markets for Government Issuers**, official 2027 **PDF 117–136 / printed 107–126**. Exact learning outcomes:

1. describe funding choices by sovereign and non-sovereign governments, quasi-government entities, and supranational agencies
2. contrast the issuance and trading of government and corporate fixed-income instruments

Stable lesson: fixed-income-05-fixed-income-markets-for-government-issuers.

| Asset | Verified actual |
|---|---|
| Questions | 38 original items: 30 official-target / 8 supplementary; LOS 15/15 and 4/4 |
| Flashcards | 38 original atomic prompts: 30 official-target / 8 supplementary |
| Formula records | 0 new, 0 reused; source has no numbered equations or new formula family |
| Worked examples / exhibits | 5 original examples / 2 original comparison matrices |
| Interactive tool | GovernmentIssuanceNavigator: 36 tests, comprising 29 service and 7 component tests |
| Chapter examination | 12 unique official-target items, six per LOS; 18 minutes or untimed |
| Mock coverage | 0 reviewed, mapped, accepted, excluded or claimed verified items |

All approved production counts are met without padding. Difficulty is 8 easy / 15 medium / 7 hard official and 2/4/2 supplementary, using largest-remainder rounding. Correct positions A/B/C are 10/10/10 and 3/3/2 separately. Supplementary cases qualify cash reporting, net versus gross financing, liquidity support, external receipts, fixed-bid pricing, auction failure, marginal ties and coupon/yield distinctions. Project-authored official-target items are not authentic CFA Institute exam questions.

The lesson substantively covers sovereign taxing authority and economic accounts, developed/emerging funding constraints, fiscal level versus debt composition, Ricardian assumptions and practical maturity trade-offs, benchmark benefits, currency and creditor distinctions, GO/revenue/agency/supranational repayment, auction stages and payment rules, primary dealers, secondary venues, benchmark seasoning and institutional demand.

The navigator classifies six issuer categories, three funding needs, five market stages, two auction pricing methods, two seasoning states and three support states. It does not apply treasury auction or on/off-the-run rules automatically to non-sovereign issuers. Sovereign-only controls disable for other categories. It uses established label/select styles, native keyboard controls, live text output and a responsive single/two-column layout. Tests cover independent source fixtures, missing and invalid enum values including zero/negative inputs, unchanged input, shared ranking with distinct payment, and component changes/focus/layout. Numerical rate conversion, rounding and calculation invariants are inapplicable to this classification tool. Responsive verification checks layout classes in jsdom, not a claimed physical-device browser audit.

Practice, recall, search, topic publication, Formula Explorer's zero-record explanation, lesson resources, notes, bookmarks and learner progress are integrated. Chapter tests retain scoring, explanations, confidence, timeout, untimed mode, pause/resume/reload, selected answers and corrupt-storage rejection. Availability does not complete a lesson for a learner. Existing chapter tests and all prior IDs remain.

All 20 official pages and seven relevant IFT 2025 text pages were read. Fresh extraction matches the retained official text and authoritative SHA-256. Four official pages (120, 124, 128, 131) were rendered and inspected. Two-pass library revalidation freshly hashed 218 files, with zero additions or content changes. Thirty-one PDFs without extractable text remain visually unreviewed, and no mock items were reviewed or mapped. An accidental broad provider extraction is retained privately and expressly excluded from reviewed-source claims; only the correctly selected seven-page Fixed Income note informs verification.

Independent methods, performed by the same agent rather than a claimed second reviewer, use 38 separately specified semantic answer fixtures and source reasons, separate distractor/card review, source evidence for both exact LOS, and 50-digit Python Decimal calculations. Eight source numeric checks cover chart totals, maturity change, auction bid coverage/coupon floor/price units and regular term-sheet coupon cash flows. All five original examples are separately checked, including classifications and assumptions. The independent check corrected the original auction arithmetic before publication: discriminatory proceeds are 8.976 million, compared with 8.919 million under uniform pricing for the same fixed bids. No production function is its own expected-result oracle. Private audits, source matrix, calculations, chapter review and reviewed-output hashes remain ignored.

The reviewed [October 2026 official 2027 errata notice](https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf) contains no LM5 entry; its Fixed Income list moves from LM4 to LM6. Four additional source discrepancy groups are resolved in original teaching: the 85% narrative versus 88% long-term maturity chart; the extra assumptions needed for a shortest-maturity cost prescription; external creditor residence versus currency denomination; and the Ginnie Mae issuer/guarantor conflation. [Ginnie Mae's primary training material](https://www.ginniemae.gov/issuers/issuer_training/Documents/ginniemae_foundations_overview_transcript.pdf) confirms approved institutions issue the MBS it guarantees. The lesson states the distinction and uses a hypothetical infrastructure agency for borrowing examples. Seven further qualifications address benchmark risk, compliant bids, conditional auction benefits, supranational credit, support/liquidity, dollar settlement and historical observations. See KI-L47. Fresh full-range 2026 comparison is unchanged after layout normalization; earlier material never controls the 2027 scope.

LM1–LM4 public learning assets and all five frozen subjects are hash-identical. The only LM4 test change updates aggregate publication expectations, guarded by exact restoration against the prior commit. New mapping guards preserve all four prior production records and registry/manifest entries, reject later-module production and retain 12 negative cases. The LM5 gate adds six negative bank cases, verifies all evidence and reviewed hashes, and compares global IDs and normalized stems/fronts. Earlier validators and tests remain.

Questions and cards are separate local dynamic chunks. The navigator is lazy; Markdown remains fetched by the established lesson/search path. Initial growth comes from necessary manifest, search/topic and chapter metadata. No eager Fixed Income bank import, dependency change, cache-policy change or new runtime service is introduced.

| Metric | v1.11.4 | v1.11.5 | Difference |
|---|---:|---:|---:|
| Initial JavaScript | 2,196.51 kB | 2,198.78 kB | +2.27 kB (+0.10%) |
| Vite-reported gzip | 303.44 kB | 303.81 kB | +0.37 kB (+0.12%) |
| Mixed-import notices | 49 | 49 | 0 new; Fixed Income 0 |
| Lint warnings | 122 | 122 | 0 new |

Lazy navigator chunk: 7.78 kB / 2.63 kB gzip. The existing >700 kB warning remains. The intermittent CSS plugin-timing diagnostic reappeared; KI-L46 already documents reproduction on unchanged LM3. No threshold is suppressed. The new navigator's responsive classes increase generated CSS from 34.48/6.28 kB to 34.76/6.33 kB raw/gzip; no frozen source stylesheet changes.

Validation: **npm run check passed (exit 0)**, including all mock/content/encoding/mapping/certification gates, lint, tests, TypeScript and production build. **971 tests across 140 files**, up 58 tests and five files. Navigator 36 tests and chapter selector/component 17 tests pass. Lint **0 errors / 122 existing warnings**. The focused initial integration run passed 64 tests. The final full run also passed after the review adjustment to use existing form-control styles.

Package and lockfile **1.11.5**; dependency lock is identical apart from version fields. Global inventory: 56 lessons, 2,778 questions, 2,778 cards, 404 formulas, 92 tools. Fixed Income: **5/19 modules (26.32%), 12/51 LOS**, 223 questions/cards (178 official / 45 supplementary), seven new formula records across earlier modules and five tools; not content-frozen. LM6–LM19 remain mapping-only; the comprehensive assessment is separately planned.

Automatic scoped commit after successful final checks: feat(fixed-income): implement and verify LM5. No GitHub push. Stop after LM5; do not begin LM6.
