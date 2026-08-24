# Release notes — v1.10.13

This release performs aggregate certification and content freeze for the complete official 2027 Equity Investments topic. No new module is added; EQ-LM1 through EQ-LM12 were each individually produced and verified across v1.10.1–v1.10.12.

- Certified exactly 12 official modules and 37 unique official LOS, with no missing, duplicate, or extra outcomes, no LM13+ leakage, and every module registered as `status:'verified'` in `equityCurriculum.ts`.
- Recomputed 635 questions and 635 flashcards directly from production assets: 505 official-target and 130 supplementary in each bank, with no duplicate IDs or duplicate stems/fronts across modules.
- Certified 70 Equity-owned formulas, 12 registered interactive tools, and 12 chapter exams, with existing documented cross-module formula-reuse decisions (KI-L27, KI-L31, KI-L32, KI-L34, KI-L36, KI-L37) regression-checked and confirmed still valid.
- Implemented and tested a new 84-question comprehensive assessment (`EquityComprehensiveAssessment.tsx`), balanced 7 questions per module across all 12 official modules, reachable at `/practice?mode=equity`, reusing the shared `assessmentService.ts` selection/scoring infrastructure already proven by the Quantitative and Economics assessments.
- A fresh, independent re-verification of every module's printed-page source citation against the official 2027 PDF found and fixed a systematic +2-page transcription error specific to EQ-LM1, EQ-LM2, and EQ-LM3 (the three earliest-produced modules); the underlying PDF page ranges, LOS, formulas, questions, and flashcards were already correct and required no change. See `KNOWN_ISSUES.md` KI-L38.
- Equity's question and flashcard banks are entirely original works with no mock-bank or premium-pack items mapped in — an intentional, disclosed scope limitation rather than an oversight.
- Added a dedicated `validate-equity-certification` release gate, self-contained (reads only from `src/data`, `public/content/equity`, and shared integration files, independent of `.local-research`), verifying module/LOS registration, content totals, duplicate-ID checks, formula/tool/chapter-exam registration, and the comprehensive assessment's balanced selection.
- Re-ran the full validation pipeline (`npm run check`): 112 test files / 675 tests passing, 0 lint errors, production build succeeds at 2,183.81 kB initial JavaScript (301.18 kB gzip).
- Confirmed Quantitative Methods, Economics, Financial Statement Analysis, and Corporate Issuers remain untouched and content-frozen at their existing certified states.

**Known limitation:** the new comprehensive assessment and `/practice?mode=equity` route were verified through unit tests against real production data and structural identity to the already-proven Economics assessment component, not through interactive browser testing.

Equity Investments is now **12/12 modules, 37/37 LOS, 100%, verified and content-frozen**. Fixed Income and all other pending topics remain untouched.
