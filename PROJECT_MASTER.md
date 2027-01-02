# CFA PASS SYSTEM Professional — Project Master

> Read this document, `ROADMAP.md`, and `KNOWN_ISSUES.md` before starting any future release.

## Project overview

CFA PASS SYSTEM Professional is an independent, offline-first CFA Level I study application built with React, TypeScript, Vite, Tailwind CSS, Markdown, and local browser storage. It combines lessons, practice questions, flashcards, formulas, interactive tools, search, assessments, and progress tracking.

## Vision

Build a reliable, premium-quality study system in deliberate, verifiable releases. Curriculum fidelity, original writing, mathematical accuracy, accessibility, local-first privacy, and stable learner progress take priority over release speed.

## Release state

- **Current release:** v1.12.3 (Exam Questions 2027)
- **Curriculum baseline:** v1.11.5 — Fixed Income LM5 production and independent verification
- **Current status:** Fixed Income has 5/19 modules and 12/51 LOS content-verified; LM6–LM19 remain mapping-only. Quantitative Methods, Economics, FSA, Corporate Issuers and Equity remain VERIFIED AND CONTENT-FROZEN.
- **Next release:** FI-LM6 requires separate authorization; stop after LM5.

## Current repository statistics

Measured on 2026-10-14 for the v1.11.5 release.

| Measure | Current value |
|---|---:|
| Published lessons | 56 |
| Quantitative study lessons | 12 |
| Economics lessons | 8 |
| FSA study lessons | 12 (all verified and content-frozen) |
| Corporate Issuers study lessons | 7 (verified and content-frozen) |
| Equity Investments study lessons | 12 of 12 verified and content-frozen (100%) |
| Fixed Income study lessons | 5 of 19; 12 of 51 LOS verified; not frozen |
| Questions | 2,778 total; Equity LM1–LM12 635 (505 official / 130 supplementary) |
| Flashcards | 2,778 total; Equity LM1–LM12 635 (505 official / 130 supplementary) |
| Formulas | 404 total; 165 Quantitative; 42 Economics; 110 FSA; 10 Corporate Issuers; 70 Equity; 7 new Fixed Income |
| Registered interactive tools | 92 |
| Comprehensive assessments | 3 (Quantitative 90-question; Economics 60-question; Equity 84-question) |
| Automated tests | 971 |
| Test files | 140 |
| Initial JavaScript bundle | 2,198.78 kB |
| Initial JavaScript gzip | 303.81 kB |
| Documentation | Foundation set complete; curriculum and verification records remain iterative |

## Topic completion

| Topic | Published lessons | State |
|---|---:|---|
| Quantitative Methods | 12 | VERIFIED AND CONTENT-FROZEN |
| Economics | 8 (8 of 8 official modules verified: ECO-LM1, ECO-LM2, ECO-LM3, ECO-LM4, ECO-LM5, ECO-LM6, ECO-LM7, ECO-LM8) | VERIFIED AND CONTENT-FROZEN |
| Financial Statement Analysis | 12 | VERIFIED AND CONTENT-FROZEN |
| Corporate Issuers | 7 (CI-LM1–CI-LM7; 22/22 LOS certified) | VERIFIED AND CONTENT-FROZEN |
| Equity Investments | 12 of 12 (EQ-LM1–LM12; 37/37 LOS certified) | VERIFIED AND CONTENT-FROZEN |
| Fixed Income | 5 | LM1–LM5 content-verified: 5/19 modules, 12/51 LOS; not frozen |
| Derivatives | 0 | Planned |
| Alternative Investments | 0 | Planned |
| Portfolio Management | 0 | Planned |
| Ethical and Professional Standards | 0 | Planned |

## Curriculum and verification status

- Quantitative Methods currently uses 11 official modules presented through 12 stable study lessons because LM7 is split into Estimation and Hypothesis Testing.
- v1.6.3 verifies the source-backed official map and classifies all current Quantitative learning assets; lesson/item remediation remains pending v1.6.4 and v1.6.5.
- The future progress migration and target manifest are designed but are not executed by v1.6.3.
- Economics is VERIFIED AND CONTENT-FROZEN as of v1.7.9 across all 8 official 2027 modules, presented through 8 stable study lessons.
- Financial Statement Analysis is verified and content-frozen across all 12 official 2027 modules as of v1.8.12.
- Corporate Issuers is mapped across 7 official 2027 modules; CI-LM1–CI-LM7 and all 22 LOS are aggregate-certified and content-frozen as of v1.9.8.
- Equity Investments is mapped from the official 2027-only source across 12 modules and 37 LOS. EQ-LM1–LM12 are verified and the topic is aggregate-certified and content-frozen as of v1.10.13.
- Other topics remain intentionally unpublished.
- Detailed status belongs in `docs/CURRICULUM_STATUS.md`.
- Source alignment and mathematical verification are distinct gates. “Published” never means “fully verified” unless the verification column explicitly says so.

## Technical debt and known issues

Do not fix unrelated issues opportunistically. Record them in `KNOWN_ISSUES.md` and schedule them through a release. Current priorities include text-encoding cleanup, dependency-range determinism, continued mathematical verification, and expanded accessibility coverage.

## Release checklist

Every release must complete planning, implementation, self-review, validation, tests, build, documentation, release notes, this master update, and the known-issues update. Use `RELEASE_CHECKLIST.md` as the authoritative checklist.

## Coding standards

- Preserve the established architecture and stable routes unless a release explicitly authorizes change.
- Prefer small typed modules, explicit domain names, deterministic pure services, and accessible React components.
- Avoid unrelated cleanup in scoped releases.
- Preserve user data through versioned, idempotent migrations.
- Follow `DEVELOPMENT_STANDARDS.md` for detailed conventions.

## Content standards

- Write original instructional content; never copy commercial or official curriculum prose.
- Use verified official sources only for curriculum scope and outcome references.
- Separate official scope from supplementary material explicitly.
- Recalculate examples and validate linked assets before publication.

## Lesson standards

Each production lesson needs a clear introduction, relevance, outcomes or approved scope statements, complete explanations, worked examples, interpretation, exam guidance, common mistakes, revision material, and a concise summary. All internal IDs and links must resolve.

## Formula standards

Every formula record requires a stable ID, expression, variables, meaning, intuition where applicable, worked example, common mistake, lesson relationship, curriculum classification, and tags. Symbols and units must be consistent with the lesson.

## Flashcard standards

Cards must be atomic, unambiguous, original, tagged, classified, linked to one study lesson, and useful without hidden context. Avoid duplicating question stems or turning paragraphs into cards.

## Question standards

Questions require exactly three plausible options, one defensible answer, difficulty, estimated time, curriculum relationship, related formulas where applicable, a correct explanation, and an explanation for every option. Calculation inputs and rounding must be reproducible.

## Interactive tool standards

Tools must teach a verified lesson concept, validate inputs, expose assumptions, provide interpretation, support keyboard use, remain responsive, and have deterministic service-level tests for core calculations.

## Testing standards

- Add meaningful tests for new behavior and regressions.
- Keep tests deterministic and independent of external services.
- Test migrations, invalid inputs, boundary cases, accessibility-relevant behavior, and content relationships in proportion to risk.
- Existing valid tests must remain green.

## Validation standards

`npm run validate-content`, `npm run lint`, `npm run test`, `npm run build`, and `npm run check` must pass. Never weaken a validation rule merely to permit invalid content. New content types require corresponding validation.

## Commit convention

Use Conventional Commits: `type(scope): concise imperative summary`. Common types are `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, and `build`. Keep one release or cohesive change per commit.

## Semantic version convention

- **Patch (`x.y.Z`)**: documentation, verification, safe remediation, or backward-compatible maintenance.
- **Minor (`x.Y.0`)**: a substantial backward-compatible feature or content capability.
- **Major (`X.0.0`)**: a planned topic milestone or intentionally breaking platform generation, as defined by the roadmap.

## Definition of Done

A release is done only when its authorized scope is implemented without unrelated changes; self-review is complete; content and data links are valid; required tests and validation pass; production build passes; documentation, release notes, master status, curriculum status where relevant, and known issues are current; no private reference artifacts are exposed; remaining limitations are stated honestly; and the recommended commit message is provided.


## Fixed Income mapping milestone v1.11.0

At v1.11.0, official 2027 Fixed Income mapping established 19 modules and 51 LOS with no production assets. The estimates remain 819 official-target + 204 supplementary questions/cards, 193 examples, 63 formula candidates, 66 exhibits and 19 tools. The 114-question comprehensive assessment remains planned for separate aggregate authorization.

## Fixed Income LM1 release v1.11.1

Fixed Income v1.11.1 publishes and independently verifies **FI-LM1 — Fixed-Income Instrument Features**, PDF 13–32 / printed 3–22 of the official 2027 source. **1/19 modules (5.26%) and 2/51 LOS** are verified; the topic is not content-frozen. LM1 contains 32 official-target + 8 supplementary original questions and matching flashcards, 6 worked examples, 3 original exhibits, zero new formula records, one instrument/covenant classifier and a 12-question, 18-minute chapter exam drawing six questions per LOS. Search, practice, flashcards, Formula Explorer’s zero-record explanation, progress, notes and bookmarks are integrated. LM2–LM19 remain mapping-only. No mock questions were reviewed or mapped; 31 PDFs without text remain unreviewed. The 2027 negative pledge correction is incorporated; LM1 source arithmetic, yield-scenario and boundary wording inconsistencies are recorded in `KNOWN_ISSUES.md`. All five previously frozen subjects retain their certification and published assets. See `docs/RELEASE_NOTES_v1.11.1.md`. FI-LM2 requires separate authorization.

## Fixed Income LM2 — historical v1.11.2 milestone

FI-LM2 **Fixed-Income Cash Flows and Types** is independently verified against official 2027 PDF33–63 / printed23–53. Fixed Income now has **2/19 modules (10.53%) and 4/51 LOS** verified; 17 modules remain mapping-only, with no topic freeze. Stable lesson: fixed-income-02-fixed-income-cash-flows-and-types.

LM2 contains 40 official-target + 10 supplementary questions and matching atomic cards; official LOS 30/10, supplementary 7/3; 10 original worked examples; 4 original exhibits; 3 new formula records plus unchanged reused loan-payment-04; one lazy cash-flow/contingency explorer; and a persistent 12-question, 18-minute or untimed chapter exam drawing 9/3 per LOS, with confidence and outcome review. Search, practice, recall, formulas, progress, notes, bookmarks and statistics are integrated; publication never marks a learner complete.

All source numerical examples and original numeric scenarios were recalculated independently. Six source inconsistency groups and IFT's CoCo-trigger conflict are resolved using explicit original terms; see KI-L42. Two-pass revalidation found no changed or added files among 218 sources. No mock items were reviewed/mapped; 31 textless PDFs remain visually unreviewed. Private evidence remains ignored. LM1 and five frozen subjects retain public learning assets unchanged. See docs/RELEASE_NOTES_v1.11.2.md. LM3 requires separate authorization.


## Fixed Income LM3 — historical v1.11.3 milestone

FI-LM3 **Fixed-Income Issuance and Trading** is source-verified against official 2027 PDF 65–87 / printed 55–77, with three exact LOS. Stable lesson: fixed-income-03-fixed-income-issuance-and-trading. Fixed Income has **3/19 modules (15.79%) and 7/51 LOS** verified; LM4–LM19 remain mapping-only and unpublished; no topic freeze. Learner completion is unchanged by publication.

LM3 delivers 36 official-target + 9 supplementary original questions and matching atomic flashcards (official LOS 12/12/12, supplementary 3/3/3), zero new formula records, six worked examples, three original exhibits and one market segment/trading navigator with 33 service/component tests. The chapter exam draws twelve unique official items, four per LOS, with an eighteen-minute or untimed mode, persistence, pause/resume, confidence and review.

Separate fixed semantic answer fixtures and Python Decimal arithmetic verify all original items and numerical scenarios without relying on production TypeScript. This is independent-method verification by the same agent, not a claimed second reviewer. All23 official pages and nine accessible IFT pages were read; source charts were visually inspected. Four source discrepancies are documented in KI-L43, with the latest official October 2026 matching erratum applied. Two-pass revalidation rehashed 218 files with zero additions/content changes. Thirty-one textless PDFs and all mock items remain unreviewed; mock coverage 0.

Only Fixed Income JSON imports move behind a shared dynamic loader. Practice, recall, formulas and search retain APIs, IDs and progress; loading failures offer retry on study routes. LM1/LM2 public learning assets and all five frozen subjects are hash-identical. No new dependencies. Initial JavaScript falls from 2,339.99 to 2,193.88 kB (−146.11 kB,−6.24%); Vite-reported gzip from 323.68 to 303.02 kB (−20.66 kB,−6.38%). Mixed-import notices54→49: all Fixed Income notices removed, existing frozen-subject notices remain. The existing >700 kB warning remains. Lint 0 errors/122 existing warnings; 842 tests/130 files; typecheck/build pass. Full-pipeline result: docs/RELEASE_NOTES_v1.11.3.md.

Package/lock 1.11.3; 54 lessons, 2,690 questions, 2,690 cards, 400 formulas, 90 tools. Automatic scoped commit authorized after checks; no push. Stop before LM4.


## Fixed Income LM4 — historical v1.11.4 milestone

FI-LM4 **Fixed-Income Markets for Corporate Issuers**, official 2027 PDF 89–116 / printed 79–106, is independently verified across three exact LOS. Stable lesson: fixed-income-04-fixed-income-markets-for-corporate-issuers. Fixed Income now has **4/19 modules (21.05%) and 10/51 LOS** verified; LM5–LM19 remain mapping-only and unpublished. The topic is not frozen, and publication never changes learner completion.

LM4 delivers 40 official-target + 10 supplementary original questions and matching atomic flashcards, with official LOS allocation 10/20/10 and supplementary 3/4/3. Nine original worked examples and four original exhibits support four new repo formula records plus unchanged reused ebit-interest-coverage-fsa-11. One lazy repo collateral/funding lab has 49 tests (42 service, seven component). Its chapter exam draws 12 unique official items, LOS 3/6/3, with 18-minute and untimed modes, confidence, explanations, review and pause/resume/reload persistence.

All 28 official pages and 11 relevant IFT 2025 text pages were read. Separate fixed answer fixtures verified all 50 keys; 50-digit Decimal references recalculated every original numeric example/question and the source calculations without importing production TypeScript. Four official pages were visually checked. The authentic October 2026 official errata notice applies a 28 July 2026 correction to printed page 93: reverse-repo cash profit adds signed repo interest to the short gain. Six additional source discrepancy groups and five qualifications are resolved in original teaching; see KI-L45. This is independent-method review by the same agent. Two-pass revalidation rehashed 218 files with no content changes or additions. Thirty-one textless PDFs remain visually unreviewed; no mock items were reviewed, mapped, excluded or claimed verified.

LM1–LM3 public learning assets and all five frozen subjects are hash-identical. Existing chapter behavior and progress IDs are preserved. Fixed Income banks remain dynamically loaded; LM4 introduces no eager bank imports and no new dependency. Initial JavaScript is 2,196.51 kB versus 2,193.88 kB (+2.63 kB, +0.12%); Vite gzip 303.44 versus 303.02 kB (+0.42 kB, +0.14%). Mixed-import notices remain 49, with zero Fixed Income notices; the existing >700 kB warning remains. Full npm run check passes: 913 tests across 135 files, lint 0 errors/122 existing warnings, TypeScript and build. A CSS plugin-timing diagnostic also reproduces unchanged LM3; see KI-L46 and docs/RELEASE_NOTES_v1.11.4.md.

Package/lock 1.11.4; 55 lessons, 2,740 questions, 2,740 cards, 404 formulas and 91 tools. Fixed Income totals: 185 questions/cards (148 official-target /37 supplementary), seven new formula records and four tools. Commit automatically only after the full pipeline passes; no push. Stop before LM5.

## Fixed Income LM5 release v1.11.5

FI-LM5 **Fixed-Income Markets for Government Issuers**, official 2027 PDF 117–136 / printed 107–126, is independently verified across two exact LOS. Stable lesson: fixed-income-05-fixed-income-markets-for-government-issuers. Fixed Income has **5/19 modules (26.32%) and 12/51 LOS** verified; LM6–LM19 remain mapping-only. No content freeze or automatic learner completion.

LM5 delivers 30 official-target + 8 supplementary original questions and matching cards, five examples, two exhibits, zero new or reused formulas, and one lazy government issuance navigator with 36 tests (29 service, seven component). Its chapter draws 12 unique official items, six per LOS, in 18-minute timed or untimed mode with scoring, confidence, explanations, pause/resume and reload. Practice, search, recall, topic, formula explanation, notes, bookmarks and progress are integrated.

All 20 official pages and seven relevant IFT 2025 pages were read; four official pages visually inspected. Separate semantic fixtures audit all 38 answer keys; 50-digit Decimal checks every original example and eight source numeric illustrations. This is independent-method verification by the same agent, not a second reviewer claim. No LM5 correction in the October 2026 errata; four source discrepancy groups resolved and seven qualifications recorded in KI-L47. Fresh 2026 comparison is unchanged. Library revalidation hashes all 218 files with zero additions/content changes; 31 textless PDFs and all mocks remain unreviewed, with zero claimed coverage.

LM1–LM4 learning assets and five frozen subjects are unchanged. Dynamic banks and lazy tool preserve performance: initial JavaScript 2,198.78 kB (+2.27 kB, +0.10%); Vite gzip 303.81 kB (+0.37 kB, +0.12%); 49 mixed-import notices, zero Fixed Income. No new dependency. Existing large-chunk warning and intermittent baseline CSS timing diagnostic remain. Full npm run check passes: 971 tests across 140 files, lint 0 errors/122 existing warnings, TypeScript and build.

Package/lock 1.11.5; 56 lessons, 2,778 questions, 2,778 cards, 404 formulas and 92 tools. Fixed Income totals 223 questions/cards (178 official/45 supplementary), seven new formula records and five tools. See docs/RELEASE_NOTES_v1.11.5.md. Commit after final checks; no push; stop before LM6.


## Exam Questions 2027 (v1.12.3)

Exam practice now isolates starter records and supports multiple saved sessions. The private library retains 1,003 verified records. Curriculum releases remain unchanged. See [provider setup](docs/EXAM_QUESTIONS_2027_PROVIDERS.md) and [release notes](docs/RELEASE_NOTES_v1.12.3.md).
