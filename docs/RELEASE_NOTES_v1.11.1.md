# Release notes v1.11.1 — Fixed Income LM1

Fixed-Income Instrument Features is now published and independently verified against the official 2027 curriculum, PDF13–32 / printed3–22. The stable lesson ID is `fixed-income-01-fixed-income-instrument-features`. Both official LOS are covered substantively:

- describe the features of a fixed-income security
- describe the contents of a bond indenture and contrast affirmative and negative covenants

The release delivers 32 official-target + 8 supplementary original questions and matching flashcards, 6 worked examples, 3 original exhibits, zero new formula records and one instrument/covenant classifier. Approved targets are met without deviations. The elementary payment/yield relationships are taught without duplicating formula records; Formula Explorer explains the zero-record result. Questions are project-authored, not actual CFA Institute questions. Answer positions are 11/11/10 official and 3/3/2 supplementary; difficulty is 8/16/8 and 2/4/2.

The pure classifier distinguishes original and remaining tenor, coupon mechanism, seniority, issuer repayment source, embedded rights and covenant actions. Missing repayment or ambiguous actions request context; invalid tenors/enums are rejected. Source taxonomy for pari passu/cross-default and the corrected negative pledge definition is preserved. Unit and component tests cover ordinary cases, boundaries, invalid inputs and classification invariants.

The chapter examination selects 12 unique official-target questions, six per LOS, with 18 minutes or untimed mode, pause/resume/reload, outcome and confidence diagnostics. Original practice, flashcards, tool/lesson search, local progress, notes and bookmarks use existing stable storage. Other subjects’ routes, IDs and published assets are preserved; no learner-data migration is needed.

Independent verification used fresh official PDF extraction/hash and exact LOS comparison, a separate semantic answer-key review, Decimal arithmetic and visual review of official PDF pages 14/21/22/28. All 40 question keys, 40 cards, 6 examples and 3 original exhibits passed review. Source issues recorded in KI-L41: coupon arithmetic typo, unexplained YTM illustration scenario change and one-year boundary wording. Original content uses correct calculations and labeled assumptions rather than guessing source corrections.

Mock coverage remains 0 reviewed/ 0 mapped. All 31 PDFs lacking text remain unreviewed; no OCR or scanned-mock review claimed. Private audits and prior research remain untracked and preserved.

Fixed Income is 1/19 modules produced and verified (5.26%), 2/51 LOS; it is not content-frozen. LM2–LM19 remain mapping-only. Quantitative Methods, Economics, FSA, Corporate Issuers and Equity retain their freeze/certification states and byte-identical published assets. No comprehensive Fixed Income assessment is shipped.

Full `npm run check` passed with native exit 0 on 2026-10-09: all curriculum/content/certification validators, 724 tests across 117 files (49 added; 34 classifier tests), lint with 0 errors and 122 existing warnings, TypeScript and production build. Initial JS is 2,252.01 kB / 311.34 kB gzip; classifier lazy chunk is 6.87 kB / 2.71 kB gzip. The main chunk grows 68.20 kB / 10.16 kB gzip from original question/card banks and shared exam integration. Existing chunk-size and static/dynamic-import warnings persist; the two new LM1 dataset notices follow the established static practice/search plus dynamic statistics loading pattern. No dependency or runtime network-service additions. Frozen assets and existing lesson metadata match the preserved baseline; LM2–LM19 planning records are byte-equivalent in structure to v1.11.0. Mapping/content negative checks: 12/5.

Package and lockfile: 1.11.1. Scoped commit: `feat(fixed-income): implement and verify LM1`. No push. Stop after LM1; later production requires separate authorization.
