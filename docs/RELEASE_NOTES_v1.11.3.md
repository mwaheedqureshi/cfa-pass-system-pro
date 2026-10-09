# v1.11.3 — Fixed Income LM3 production, verification and performance

Official module: **Fixed-Income Issuance and Trading**, official 2027 **PDF 65–87 / printed 55–77**. Exact outcomes:

1. describe fixed-income market segments and their issuer and investor participants
2. describe types of fixed-income indexes
3. compare primary and secondary fixed-income markets to equity markets

Stable lesson: fixed-income-03-fixed-income-issuance-and-trading.

| Asset | Verified actual |
|---|---|
| Questions |45:36 original official-target + 9 supplementary; official LOS 12/12/12; supplementary 3/3/3; A/B/C12/12/12 and 3/3/3|
| Flashcards |45:36 + 9; atomic original recall prompts|
| Formulas |0 new; no unsupported or duplicate records|
| Worked examples / exhibits |6 original examples /3 original tables|
| Tool |MarketSegmentTradingNavigator; 33 tests:29 pure + 4 component|
| Chapter exam |12 unique official-target items; 4/4/4 LOS; 18 minutes or untimed; scoring, explanations, confidence, pause/reload and review|
| Mock coverage |0 reviewed/mapped/claimed verified; 31 textless library PDFs unreviewed|

Search, practice, flashcards, zero-formula explanation, topic statistics, progress, notes and bookmarks are integrated. Publication does not auto-complete learning. LM1/LM2 learning assets and five frozen subjects retain exact raw hashes; older selectors, tools, IDs and assessments are unchanged. LM4–LM19 mapping records remain identical and unpublished. No new dependencies.

Source verification read all 23 official pages and nine relevant IFT text pages (branded 2024, filename 2025); visually checked official charts/key pages 73/74/87. Two-pass revalidation rehashed 218 files, zero changed/added. All source numerical tables, input terms, index thresholds and clock intervals were checked independently; all six allocation tables sum 100%. Separate fixed semantic fixtures verify 45 question keys; Decimal arithmetic recomputes all numerical examples/questions without importing production JS. Cards, distractors and explanations were separately reviewed against source anchors. This is independent-method verification by the same agent, not a claim of a second agent or human sign-off. Reviewed output hashes and complete per-LOS/audit records remain ignored in .local-research.

Four discrepancies (KI-L43): matching key corrected by the [latest official October 2026 errata](https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf); BBB-minus belongs to IG; high-yield funding constraints are conditional; 28 eligible currencies are not 28 countries. The erratum pairs distressed debt with hedge funds and unsecured corporate bonds with insurers. Secondary credit shorthand and unsupported legal/auction extensions are excluded. Sovereign risk-free treatment, replication difficulty and distressed recovery are qualified. Source has 0 explicit equations; conceptual targets are met without padding formulas. Prior-year CP answer-key change and matching swap were checked; current errata supersedes the latter.

Performance change is confined to Fixed Income banks. Search and study routes share literal dynamic imports; complete recall decks initialize after loading. Study routes expose loading/error/retry; existing bank IDs, API types and progress keys remain intact. Search loads local chunks asynchronously on mount. No external data request or cache-policy change is introduced. Seven Fixed Income bank chunks (three question, three card, one formula) are separate from the initial chunk; the LM3 tool is also lazy.

| Build measure |v1.11.2|v1.11.3|Change|
|---|---:|---:|---:|
|Initial JavaScript|2,339.99 kB|2,193.88 kB|−146.11 kB (−6.24%)|
|Vite-reported gzip|323.68 kB|303.02 kB|−20.66 kB (−6.38%)|
|Mixed-import notices|54|49|−5; all Fixed Income notices removed|
|Lint warnings|122|122|0 new|

Lazy navigator 6.76 kB/2.74 kB gzip. The remaining 49 mixed-import notices are existing frozen-subject imports; the existing >700 kB warning remains. These concerns are documented in KI-L44; no broad refactor or warning-limit change.

Validation: **npm run check passed (exit 0)**; all mock/content/encoding/curriculum/certification gates, lint, tests, TypeScript and Vite build. **842 tests across 130 files**,64 additional tests across 8 new files. Lint **0 errors/122 existing warnings**. Mapping gate 12 negative checks, LM1/LM2/LM3 banks 5/6/6 negative checks. New tests cover navigator boundaries/invalids/UI, chapter coverage and persistence, independent publication, bank identity, loading failure/retry/unmount and route/search/formula integration. No gate weakened.

Package/lock **1.11.3**. Repository 54 lessons, 2,690 questions, 2,690 cards, 400 formulas, 90 tools. Fixed Income **3/19 modules (15.79%) and 7/51 LOS**,135 questions/cards (108 official/27 supplementary),3 new formula records in aggregate and 3 tools; not content-frozen. Comprehensive assessment remains separately planned.

Automatic scoped commit after passing checks: feat(fixed-income): implement and verify LM3. No push. Stop before LM4.
