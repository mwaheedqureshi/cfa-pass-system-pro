# Fixed Income production and release plan

v1.11.0 establishes the complete source-backed planning capability after v1.10.13. This follows topic mapping milestones v1.7.0/v1.8.0 and subsequent v1.9/v1.10 topic sequencing; a minor release is appropriate for the new 19-module map, validation gate and full production design. Historical v6.0 remains a topic-completion placeholder, not this mapping version.

- v1.11.1: FI-LM1 — Fixed-Income Instrument Features. Complete and independently verified: 1/19 modules, 2/51 LOS; not content-frozen.
- v1.11.2: FI-LM2 — Fixed-Income Cash Flows and Types. Complete and independently verified: 2/19 modules, 4/51 LOS; not frozen. Historical LM2 milestone.
- v1.11.3: FI-LM3 — Fixed-Income Issuance and Trading. Complete and independently verified: 3/19 modules,7/51 LOS; not frozen. No push; stop before LM4.
- v1.11.4: FI-LM4 — Fixed-Income Markets for Corporate Issuers. Independently verified: 4/19 modules, 10/51 LOS; no freeze. Commit after final checks, no push; stop before LM5.
- v1.11.5: FI-LM5 — Fixed-Income Markets for Government Issuers. Independently verified:5/19modules,12/51LOS;30+8questions/cards,5examples,2exhibits,0formula records,1navigator,12question6/6chapter. Commit after all checks; no push; stop beforeLM6.
- v1.11.6: FI-LM6 — Fixed-Income Bond Valuation: Prices and Yields. Planned, separate authorization required.
- v1.11.7: FI-LM7 — Yield and Yield Spread Measures for Fixed-Rate Bonds. Planned, separate authorization required.
- v1.11.8: FI-LM8 — Yield and Yield Spread Measures for Floating-Rate Instruments. Planned, separate authorization required.
- v1.11.9: FI-LM9 — The Term Structure of Interest Rates: Spot, Par, and Forward Curves. Planned, separate authorization required.
- v1.11.10: FI-LM10 — Interest Rate Risk and Return. Planned, separate authorization required.
- v1.11.11: FI-LM11 — Yield-Based Bond Duration Measures and Properties. Planned, separate authorization required.
- v1.11.12: FI-LM12 — Yield-Based Bond Convexity and Portfolio Properties. Planned, separate authorization required.
- v1.11.13: FI-LM13 — Curve-Based and Empirical Fixed-Income Risk Measures. Planned, separate authorization required.
- v1.11.14: FI-LM14 — Credit Risk. Planned, separate authorization required.
- v1.11.15: FI-LM15 — Credit Analysis for Government Issuers. Planned, separate authorization required.
- v1.11.16: FI-LM16 — Credit Analysis for Corporate Issuers. Planned, separate authorization required.
- v1.11.17: FI-LM17 — Fixed-Income Securitization. Planned, separate authorization required.
- v1.11.18: FI-LM18 — Asset-Backed Security (ABS) Instrument and Market Features. Planned, separate authorization required.
- v1.11.19: FI-LM19 — Mortgage-Backed Security (MBS) Instrument and Market Features. Planned, separate authorization required.
- v1.11.20: planned aggregate source/mathematical/content/integration verification, comprehensive assessment, then content freeze. Separate authorization required.

Each production sprint: refresh relevant source discovery and errata evidence, read exact private LOS, verify boundaries and calculation conventions, write original lesson/examples/exhibits, independently recompute calculations, resolve source discrepancies, produce classified questions/cards and audited formula records/reuse, test interactive service and UI, integrate search/practice/bookmarks/progress/chapter exam, complete per-module evidence, run `npm run check`, update governance/release notes, and commit the authorized module only. Counts are estimates; deviations require explanations rather than padding.

Aggregate gate: fresh library inventory; all 19 modules and 51 LOS audited; formula/terminology consistency across pricing/risk/credit/securitization; item uniqueness, position balance, independent recalculation and per-LOS coverage; integration/persistence tests; comprehensive assessment; resolve blocking defects before claiming content-frozen. Preserve frozen Quantitative, Economics, Corporate Issuers, FSA and Equity. Ethics and Equity production continue to require official 2027 material only.

Mapping release checklist: governance/worktree read; full source extraction; two-pass recursive discovery; exact LOS/page map; 2026 comparison; target/formula/exhibit/tool/assessment plans; private scaffolds; validator and pipeline; frozen-content/no-production checks; full tests/lint/build; governance/release notes; review and scoped commit; no push. Stop after the mapping commit. FI-LM1 production is not authorized.

LM2 scope: 40+10 questions/cards, 10 examples, 4 exhibits, 3 new formulas plus reused loan-payment-04, one explorer, 12-question/18-minute exam (9/3 LOS). Source arithmetic checked independently; no scanned-source verification claimed. Validation/bundle: docs/RELEASE_NOTES_v1.11.2.md. Automatic scoped commit authorized after checks, no push. Stop before LM3.


LM3 actuals:36 +  9 questions/cards, official 12/12/12 and supplementary 3/3/3; 6 examples; 3 exhibits; 0 new formulas; 1 navigator; 12 official chapter items4/4/4,18 minutes or untimed. Narrow Fixed Income dynamic loading only. Full verification and performance details: docs/RELEASE_NOTES_v1.11.3.md.


LM4 actuals: 40+10 questions/cards, official LOS 10/20/10 and supplementary 3/4/3; nine examples, four exhibits, four new repo formulas plus unchanged EBIT interest-coverage reuse, one lazy lab, 12 official chapter items (3/6/3), 18 minutes or untimed. Latest official reverse-repo erratum applied; six source discrepancy groups resolved. Preserve prior banks and lazy imports. Full results: docs/RELEASE_NOTES_v1.11.4.md.
