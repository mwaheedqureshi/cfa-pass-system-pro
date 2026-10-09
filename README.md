




# CFA PASS SYSTEM — Professional Edition

An independent, offline-first CFA Level I study platform built with React, TypeScript, Vite, and Tailwind CSS. It provides a scalable content engine for Markdown lessons, original practice questions, formula references, flashcards, search, and local progress tracking.

> CFA PASS SYSTEM is not affiliated with or endorsed by CFA Institute. CFA® is a registered trademark owned by CFA Institute. Curriculum outcome references are clearly separated from independently written explanations and questions.

## Current content status

The application models all ten Level I topic groups. Quantitative Methods v1.6.6 is verified and content-frozen across 11 official modules presented through 12 study lessons. Its public banks contain 545 official and 10 supplementary questions, 545 official and 10 supplementary flashcards, and 155 official and 10 supplementary formulas.

Economics v1.7.9 is verified and content-frozen across all 8 official 2027 modules (ECO-LM1 through ECO-LM8) presented through 8 study lessons, mirroring the Quantitative certification. Its public banks contain 325 official and 85 supplementary questions, 325 official and 85 supplementary flashcards, and 42 official formulas, plus 14 registered interactive tools, 8 chapter exams, and a 60-question comprehensive assessment balanced across all 8 modules.

Financial Statement Analysis v1.8.12 is verified and content-frozen across all 12 official 2027 modules and all 53 LOS. Its public banks contain 475 official and 120 supplementary questions, matching flashcards, 110 formulas/metrics, 21 tools, and 12 chapter exams. This completes FSA only; other Level I topics remain pending.

Corporate Issuers v1.9.8 is verified and content-frozen across all 7 official modules and all 22 LOS (100%). CI-LM1–LM7 together contain 285 official-target and 75 supplementary questions, matching flashcards, 10 new production formulas, 76 original exhibits, 97 worked examples, and 13 interactive tools. Aggregate lesson, assessment, formula, tool, mock, route, search, progress, statistics, encoding, and ownership certification is complete.

Equity Investments v1.10.13 is verified and content-frozen across all 12 official modules and all 37 official LOS, following the authoritative 2027-only discovery map. EQ-LM1 through EQ-LM12 contain 635 total questions and flashcards (505 official-target/130 supplementary), 70 formulas, twelve interactive tools, twelve chapter exams, and an 84-question comprehensive assessment balanced across all 12 modules. Equity is 12 of 12 official modules (100%) and all 37 official LOS, aggregate-certified.

The original plain-HTML application is preserved under `legacy/html-prototype/`.

The requested official 2027 topic-outline PDF was not present in the source repository or supplied attachment. If it is available lawfully, place the unmodified file at `public/docs/OFFICIAL_2027_LEVEL_I_TOPIC_OUTLINE.pdf`.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Developer guide](docs/DEVELOPER_GUIDE.md)
- [Authoring guide](docs/AUTHORING_GUIDE.md)
- [v1.5.1 release notes](docs/RELEASE_NOTES_v1.5.1.md)
- [v1.6.0 release notes](docs/RELEASE_NOTES_v1.6.0.md)
- [v1.6.0 release notes](docs/RELEASE_NOTES_v1.6.0.md)

## Technology

- React, TypeScript, Vite, Tailwind CSS, React Router
- `react-markdown` with `remark-gfm`
- Lucide icons
- Browser `localStorage` (no backend or authentication)
- Vitest, Testing Library, ESLint

No runtime APIs, analytics, paid services, or external content requests are used. After dependencies are installed, the production application loads only bundled files and local Markdown.

## Install and run

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite prints the local address. Other commands:

```bash
npm run build
npm run preview
npm run lint
npm run test
npm run validate-content
npm run validate-quant-verification
npm run validate-economics-verification
npm run validate-fsa-mapping
npm run validate-fsa-content
npm run validate-corporate-issuers-content
npm run validate-equity-content
npm run validate-equity-certification
npm run check
```

`npm run check` validates mocks, content, curriculum mapping, and Quantitative, Economics, FSA, Corporate Issuers, and Equity verification evidence; then it lints source, runs unit tests, and creates a production build.

## GitHub Pages deployment

The Vite base is `/cfa-pass-system-pro/`, matching the expected repository name. The workflow in `.github/workflows/deploy-pages.yml` runs the complete check and deploys `dist` on pushes to `main`.

If the repository name changes, either edit `base` in `vite.config.ts` or build with:

```bash
VITE_BASE_PATH=/new-repository-name/ npm run build
```

For a custom domain deployed at its root, use `/`.

Because the app uses client-side routes, navigation inside the deployed application works normally. A direct refresh on a nested route depends on the host's SPA fallback behavior; opening the repository root is the most portable GitHub Pages entry point.

## Content authoring

### Add a lesson

1. Add a Markdown file under `public/content/<topic>/`.
2. Add a typed manifest record to `src/content/lessonManifest.ts`.
3. Add original questions under `src/data/questions/`, flashcards under `src/data/flashcards/`, and formulas under `src/data/formulas/`.
4. Ensure IDs and cross-references match.
5. Run `npm run validate-content` and `npm run check`.

Manifest fields are `id`, `topicId`, `title`, `filePath`, `officialModuleTitle`, `estimatedMinutes`, `difficulty`, `order`, `status`, `questionSetId`, `flashcardSetId`, `formulaIds`, and `officialLearningOutcomes`.

### Markdown blocks

Standard GFM headings, tables, lists, emphasis, and links are supported. Callouts use:

```markdown
> [!INFO]
> Context or definition.

> [!TIP]
> Exam-focused guidance.

> [!WARNING]
> Common mistake or caution.
```

Dedicated visual blocks use fenced languages:

````markdown
```formula
R = (P1 - P0 + D) / P0
```

```example
Show the inputs, process, and result.
```

```calculator
List calculator keystrokes and sign conventions.
```
````

Do not place untrusted HTML in Markdown. Rendering does not use `dangerouslySetInnerHTML`.

### Question schema

Each question has `id`, `lessonId`, `topicId`, either `officialLearningOutcome` or `scopeStatement`, `difficulty`, `estimatedSeconds`, `stem`, exactly three `choices`, `correctChoiceIndex`, `explanation`, three `incorrectChoiceExplanations`, `relatedFormulaIds`, and `tags`.

Modules 9–10 use independently authored `scopeStatement` curriculum mappings because authorized official outcome wording was unavailable. These statements are not official CFA Institute Learning Outcomes.

### Formula schema

Each formula has `id`, `name`, `expression`, `meaning`, a `variables` map, `workedExample`, `commonMistake`, and `relatedLessonId`.

### Flashcard schema

Each flashcard has `id`, `lessonId`, `front`, `back`, and `tags`.

## Progress and privacy

Progress uses the versioned key `cfa-pass-progress`. Safe defaults are restored if stored JSON is missing or malformed. Completion, bookmarks, notes, quiz answers, confidence, flashcard ratings, exam date, daily goal, recent activity, last lesson, and theme remain on the learner's device. Clearing browser storage removes them.

## Educational content policy

Write original explanations, examples, and questions. Do not reproduce CFA Institute curriculum text, official questions, provider notes, logos, or visual identity. Published learning outcomes may be referenced as curriculum metadata and must be labeled separately from independent teaching content.


## Fixed Income mapping milestone v1.11.0

At v1.11.0, official 2027 Fixed Income mapping established 19 modules and 51 LOS with no production assets. The estimates remain 819 official-target + 204 supplementary questions/cards, 193 examples, 63 formula candidates, 66 exhibits and 19 tools. The 114-question comprehensive assessment remains planned for separate aggregate authorization.

## Fixed Income LM1 release v1.11.1

Fixed Income v1.11.1 publishes and independently verifies **FI-LM1 — Fixed-Income Instrument Features**, PDF 13–32 / printed 3–22 of the official 2027 source. **1/19 modules (5.26%) and 2/51 LOS** are verified; the topic is not content-frozen. LM1 contains 32 official-target + 8 supplementary original questions and matching flashcards, 6 worked examples, 3 original exhibits, zero new formula records, one instrument/covenant classifier and a 12-question, 18-minute chapter exam drawing six questions per LOS. Search, practice, flashcards, Formula Explorer’s zero-record explanation, progress, notes and bookmarks are integrated. LM2–LM19 remain mapping-only. No mock questions were reviewed or mapped; 31 PDFs without text remain unreviewed. The 2027 negative pledge correction is incorporated; LM1 source arithmetic, yield-scenario and boundary wording inconsistencies are recorded in `KNOWN_ISSUES.md`. All five previously frozen subjects retain their certification and published assets. See `docs/RELEASE_NOTES_v1.11.1.md`. FI-LM2 requires separate authorization.

## Fixed Income LM2 — historical v1.11.2 milestone

FI-LM2 **Fixed-Income Cash Flows and Types** is independently verified against official 2027 PDF33–63 / printed23–53. Fixed Income now has **2/19 modules (10.53%) and 4/51 LOS** verified; 17 modules remain mapping-only, with no topic freeze. Stable lesson: fixed-income-02-fixed-income-cash-flows-and-types.

LM2 contains 40 official-target + 10 supplementary questions and matching atomic cards; official LOS 30/10, supplementary 7/3; 10 original worked examples; 4 original exhibits; 3 new formula records plus unchanged reused loan-payment-04; one lazy cash-flow/contingency explorer; and a persistent 12-question, 18-minute or untimed chapter exam drawing 9/3 per LOS, with confidence and outcome review. Search, practice, recall, formulas, progress, notes, bookmarks and statistics are integrated; publication never marks a learner complete.

All source numerical examples and original numeric scenarios were recalculated independently. Six source inconsistency groups and IFT's CoCo-trigger conflict are resolved using explicit original terms; see KI-L42. Two-pass revalidation found no changed or added files among 218 sources. No mock items were reviewed/mapped; 31 textless PDFs remain visually unreviewed. Private evidence remains ignored. LM1 and five frozen subjects retain public learning assets unchanged. See docs/RELEASE_NOTES_v1.11.2.md. LM3 requires separate authorization.


## Fixed Income LM3 release v1.11.3

FI-LM3 **Fixed-Income Issuance and Trading** is source-verified against official 2027 PDF 65–87 / printed 55–77, with three exact LOS. Stable lesson: fixed-income-03-fixed-income-issuance-and-trading. Fixed Income has **3/19 modules (15.79%) and 7/51 LOS** verified; LM4–LM19 remain mapping-only and unpublished; no topic freeze. Learner completion is unchanged by publication.

LM3 delivers 36 official-target + 9 supplementary original questions and matching atomic flashcards (official LOS 12/12/12, supplementary 3/3/3), zero new formula records, six worked examples, three original exhibits and one market segment/trading navigator with 33 service/component tests. The chapter exam draws twelve unique official items, four per LOS, with an eighteen-minute or untimed mode, persistence, pause/resume, confidence and review.

Separate fixed semantic answer fixtures and Python Decimal arithmetic verify all original items and numerical scenarios without relying on production TypeScript. This is independent-method verification by the same agent, not a claimed second reviewer. All23 official pages and nine accessible IFT pages were read; source charts were visually inspected. Four source discrepancies are documented in KI-L43, with the latest official October 2026 matching erratum applied. Two-pass revalidation rehashed 218 files with zero additions/content changes. Thirty-one textless PDFs and all mock items remain unreviewed; mock coverage 0.

Only Fixed Income JSON imports move behind a shared dynamic loader. Practice, recall, formulas and search retain APIs, IDs and progress; loading failures offer retry on study routes. LM1/LM2 public learning assets and all five frozen subjects are hash-identical. No new dependencies. Initial JavaScript falls from 2,339.99 to 2,193.88 kB (−146.11 kB,−6.24%); Vite-reported gzip from 323.68 to 303.02 kB (−20.66 kB,−6.38%). Mixed-import notices54→49: all Fixed Income notices removed, existing frozen-subject notices remain. The existing >700 kB warning remains. Lint 0 errors/122 existing warnings; 842 tests/130 files; typecheck/build pass. Full-pipeline result: docs/RELEASE_NOTES_v1.11.3.md.

Package/lock 1.11.3; 54 lessons, 2,690 questions, 2,690 cards, 400 formulas, 90 tools. Automatic scoped commit authorized after checks; no push. Stop before LM4.
