# v1.11.4 — Fixed Income LM4 production and independent verification

Official module: **Fixed-Income Markets for Corporate Issuers**, official 2027 **PDF 89–116 / printed 79–106**. Exact learning outcomes:

1. compare short-term funding alternatives available to corporations and financial institutions
2. describe repurchase agreements (repos), their uses, and their benefits and risks
3. contrast the long-term funding of investment-grade versus high-yield corporate issuers

Stable lesson: fixed-income-04-fixed-income-markets-for-corporate-issuers.

| Asset | Verified actual |
|---|---|
| Questions |50: 40 original official-target + 10 supplementary; official LOS 10/20/10; supplementary 3/4/3 |
| Flashcards |50: 40 + 10, original atomic recall prompts |
| New formulas |4: repo initial margin, haircut, variation margin and simple repurchase cash |
| Reused formula |1: unchanged ebit-interest-coverage-fsa-11; five lesson references in total |
| Worked examples / exhibits |9 original examples /4 original matrices, timeline and dashboard |
| Interactive tool |RepoCollateralFundingLab; 49 tests (42 pure service, 7 component) |
| Chapter examination |12 unique official items; LOS 3/6/3; 18 minutes or untimed; scoring, explanations, confidence, review and pause/resume/reload |
| Mock coverage |0 reviewed, mapped, accepted, excluded or claimed verified; 31 textless PDFs remain unreviewed |

Search, practice, flashcards, formulas including reuse, topic statistics, local notes, bookmarks and progress are integrated. Availability is separate from learner completion. LM1–LM3 learning assets, selectors and tools and five frozen subjects are hash-identical. Previous chapter behavior is regression-tested. LM5–LM19 retain original mapping records and remain unpublished. No new dependencies.

All 28 official pages and 11 accessible IFT 2025 text pages were read, with four official pages 97/100/101/110 visually inspected. Two-pass library revalidation rehashed 218 files; zero additions/content changes, unchanged extraction caches reused. Separate manually specified answer fixtures verify 50 keys; 50-digit Python Decimal recalculates every original numerical question/example and source repo illustration, descriptive term, threshold and transfer direction without calling production TypeScript. Cards and distractors were separately reviewed against source anchors. This is independent-method verification by the same agent, not a second reviewer claim. Coverage, audits, source extracts and reviewed-output hashes remain ignored in .local-research.

One [official erratum](https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf) applies: correction published 28 July 2026, printed 93/PDF 103, reviewed in the authentic October 2026 notice linked from the official candidate page. Reverse-repo cash profit adds signed repo interest to short gain; tests include a small adverse price move offset by positive interest, negative-rate interest costs and break-even. Six further discrepancy groups are resolved: revolver fees, residual-funding party/fraction, collateral recipient, wrong covenant references, ABCP issuer/sponsor accounting wording and premature rounding. Five qualifications cover NIM, IG default analysis, repo economic exposure/title, unsecured recovery and call-price timing. See KI-L45. Fresh 2026 comparison confirms only reference changes on 102/109/110 and a layout-only hyphen on 90. No new mathematical family; all deliverable count targets are met.

Original supplementary allocation 3/4/3 provides three fee/receivable/rate conventions, four repo-state extensions and three long-term funding cases. Difficulty is 10/20/10 official and 3/5/2 supplementary; A/B/C 14/13/13 and 4/3/3, respectively. Questions and instructional prose are original; source tables and artwork remain private.

The established dynamic Fixed Income loader adds three LM4 chunks: questions, cards and formulas. The repo lab stays lazy. Initial growth comes from required lesson/search/topic metadata and shared chapter/reuse integration, not eager banks. No cache/offline policy changes or external runtime request. The same local loading/error/retry paths and stable learner IDs are retained.

| Metric |v1.11.3|v1.11.4|Change |
|---|---:|---:|---:|
| Initial JavaScript |2,193.88 kB|2,196.51 kB|+2.63 kB (+0.12%) |
| Vite-reported gzip |303.02 kB|303.44 kB|+0.42 kB (+0.14%) |
| Mixed-import notices |49|49|0 new; Fixed Income 0 |
| Lint warnings |122|122|0 new |

Lazy repo lab: 6.79 kB /2.65 kB gzip. Existing >700 kB warning and 49 frozen-subject mixed-import notices remain. No warning threshold, unrelated import architecture or dependency changed.

Validation: **npm run check passed (exit 0)**, including all mock/content/encoding/curriculum/certification gates, lint, tests, TypeScript and Vite build. **913 tests across 135 files**, an increase of 71 tests and five files from LM3. Lint **0 errors /122 existing warnings**, with no new warnings. All older guards remain, including 12 mapping negative cases and 5/6/6/6 LM1–LM4 bank negative cases. The focused run passed 80 tests. No validator or test was weakened.

A newly observed CSS plugin-timing diagnostic appeared in the full and confirmation builds. An isolated rebuild of the unchanged LM3 commit with the same installed dependencies also emits it (CSS transform about 1.3 seconds); that rebuild reproduces 2,193.88/303.02 kB and the identical CSS asset hash. Current CSS is also unchanged at 34.48/6.28 kB. Tailwind, PostCSS, Vite configuration and dependency versions remain unchanged. KI-L46 records this build-time observation for future profiling; it is not a demonstrated browser-runtime slowdown. The final build emitted no plugin-timing notice. No warning threshold is suppressed.


Package/lock **1.11.4**. Repository 55 lessons, 2,740 questions, 2,740 cards, 404 formulas, 91 tools. Fixed Income **4/19 modules (21.05%), 10/51 LOS**, 185 questions/cards (148 official/37 supplementary), 7 new formula records and 4 tools; not content-frozen. Comprehensive assessment remains separately planned.

Automatic scoped commit after passing checks: feat(fixed-income): implement and verify LM4. No push. Stop before LM5.
