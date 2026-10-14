# Fixed Income 2026–2027 change analysis

Compared complete local official PDFs, not an assumed unchanged syllabus. Both have 19 modules in the same order with identical exact titles and 51 identical ordered learning outcomes. No modules or LOS were added, removed, renamed, split or merged. The 2027 PDF has 553 pages versus 546 in 2026 because of the appended seven-page glossary (PDF 547–553). Module openings are unchanged; content reflows move some example/equation/exhibit anchors inside modules.

Method: compare exact opening LOS; full-module and page-level diffs after line-wrap, whitespace and soft-hyphen normalization, retaining numbers and punctuation. Full source extracts and diffs remain private. Repeated table headers, section-number position, punctuation and movement across pages were distinguished from wording/calculation changes. A chapter layout change is not a new concept.

| Module | Verified change and source anchors (2027 PDF / printed) |
|---|---|
| FI-LM1 | Negative pledge clarified as restricting new collateral pledges that subordinate existing creditors, rather than a generic prohibition on senior debt: 28 / 18. |
| FI-LM2 | Punctuation and inflation-linked interest calculation moved across 45–46 / 35–36; no new formula or concept found. |
| FI-LM3 | Short-term funding self-check answer B→A (commercial paper): 75 / 65. End practice matching answers for B and C swap: 87 / 77. |
| FI-LM4 | Reference Equation 4→Exhibit 2: 102 / 92. Covenant exhibit references become Exhibit 1 despite nearby labels 9/10 at 109–110 / 99–100; record as apparent remaining reference defects, not new exhibits. |
| FI-LM5 | Full normalized module unchanged. |
| FI-LM6 | Full normalized module unchanged. |
| FI-LM7 | G-spread 167→16.7 bps: 169 / 159. Callable example substitution 101.5→101.25: 180 / 170. Another G-spread solution changes 75→89.8 bps and benchmark 0.005235→0.003733 at 189 / 179, while preceding calculation still reports 0.005235. Compounding/yield/spread exhibits and examples reflow; no formula-family addition identified. |
| FI-LM8 | CD resale/redemption/rate figures revised at 209 / 199; FRN practice explicitly adds flat curve and changes distractor 110→100 bps at 216 / 206; solution changes answer B→C and margin 110.8→99.7 bps at 218 / 208. Revisions are substantive example corrections, with unresolved internal inconsistencies below. |
| FI-LM9 | 2y1y forward solution now uses 2-year 1.5% and 3-year 2% rates and returns 3.01% rather than 2.50%: 223 / 213. Spot accumulation exponents corrected at 234 / 224; third forward substitution 2.77%→3.54% at 235 / 225. Missing Exhibit 6 label supplied and following curve exhibits renumbered to 7–10 at 239–242 / 229–232. No new curve concept. |
| FI-LM10 | Full normalized module unchanged. |
| FI-LM11 | BRWA semiannual coupon frequency 1→2 at 283 / 273. Duration/PVBP tables and examples reflow across 290–300 / 280–290; mathematical families retained. |
| FI-LM12 | ApproxModDur hyphen and answer-label capitalization changes at 315/317 / 305/307; no substantive mathematics change identified. |
| FI-LM13 | Effective-risk self-check specifies a downward 50bp shock at 333 / 323. Portfolio illustration corrects 81.01→84.01 and modifies rounded duration at 345 / 335. Practice solution uses 0.0100 rather than 0.0200 shocks at 354 / 344, consistent with 100bp question. Reflow moves solutions to PDF 354. |
| FI-LM14 | Practice solution spread -1.35%→-1.5% and explicit convexity-rescaling distractor explanation at 391–392 / 381–382. Formula families unchanged; apparent numerical inconsistency persists below. |
| FI-LM15 | Example title drops SAR after Hong Kong at 410 / 400; pagination/table-header and punctuation changes through 416 / 406. No sovereign-credit methodology change identified. |
| FI-LM16 | Credit example EBIT/EBITDA and debt/EBITDA series recalculated at 434–435 / 424–425 (year-zero EBIT 1,330→930; EBITDA 1,730→1,330; debt/EBITDA 0.36→0.47). Issuer rating definition clarified as overall creditworthiness, typically mapped to senior-unsecured debt, at 443 / 433. |
| FI-LM17 | Term-sheet punctuation changes at 464 / 454; no substantive securitization change found. |
| FI-LM18 | Stray quotation mark removed at 480 / 470; no substantive ABS change found. |
| FI-LM19 | Punctuation/dashes and WAC symbolic weights PV→CB at 544 / 534; current-balance weighting remains the governing method. No new mortgage formula family identified. |

The stable general equations and financial conventions do not make the editions interchangeable. Corrected inputs, answer keys, definitions, shock direction and numbering must use the 2027 source. Exact named-example and exhibit locators are privately recorded, including moved/continued tables. Every source-supported equation, plus unnumbered relations, is assigned a future family or explicit reuse; no new or removed general formula family was found in this comparison.

## Source discrepancies to resolve in production

These are apparent internal discrepancies in the supplied 2027 volume, not changes to the controlling curriculum. Direct PDF renders of pages 209, 391 and 544 confirmed that the cited conflicts are visible in the document, rather than extraction artifacts. No lesson or source correction was made here.

- LM7 PDF 189 / 179: the G-spread subtraction uses a different benchmark from its immediately preceding solved yield. Recalculate the whole example. LM7 PDF 180 / 170 also retains the quoted call yield after changing an input.
- LM8 PDF 209 / 199: prose uses a 0.12% resale quote while substitution uses 0.0006; the reported 0.06% rate and amounts are inconsistent with parts of the narrative. Its next example at 210 / 200 mixes 0.1014%, 0.00122 and a conclusion favoring CP over a 0.120% CD. LM8 PDF 218 / 208 mixes printed coupon inputs and the PMT supplied to RATE. Recompute from the stated instrument terms before any pedagogical use.
- LM13 PDF 345 / 335: rounded portfolio duration 5.367 coexists with 5.368 in the table/sum; use exact market values and disclose rounding.
- LM14 PDF 391 / 381: substituting -0.015 into -7*s+0.5*51*s² gives 0.1107375, rather than the printed 0.0993; do not accept a printed solution without solving the quadratic. The Bond 1/Bond 2 distractor text also repeats Bond 1 incorrectly.
- LM19 PDF 544 / 534: WAC's last 18-million tranche term uses a 23-million denominator rather than the 83-million total, while the reported 3.47% matches normalized 83-million weights. PDF 533 / 523 has a duplicated “million” unit in NOI prose. Preserve the weighted-average definition and use original independently calculated examples.

Production gates must check updated official errata when that separately authorized sprint starts. Mapping counts/titles/LOS are verified; these discrepancies prevent blanket mathematical certification of source examples and remain explicit issues. Older editions never override the 2027 LOS or scope. Equity and Ethics retain their official-2027-only production rule.

## LM1 production verification v1.11.1

Negative pledge clarification (PDF28/printed18) is incorporated throughout original content. Fresh extraction and visual review confirmed a factor-of-ten quarterly coupon error on PDF14/printed4; PDF21–22 switch the same illustrated five-year issue from a calculated 2.98% YTM to a supplied 3.2% curve point without explaining the scenario change; PDF23 describes money market maturity as less than one year whereas PDF18 includes one year. Independent arithmetic and the inclusive main definition govern original examples. The curve subtraction itself is valid for its supplied yields; no unstated source correction is invented. See KI-L41 and private LM1 calculation evidence.


## LM4 production verification v1.11.4

Fresh comparison confirms reference changes on PDF102 (Equation4 to Exhibit2),109 and110 (covenant references incorrectly changed from9/10 to1). PDF90 has only a page-ending hyphen layout difference. No new formula family. Current official October2026 errata, correction published28July2026, supersedes printed93/PDF103 short-strategy profit wording. Separate cash-flow checks give short gain plus signed repo interest. Main equations and original explicit terms resolve fee, own-funding/party, recipient, ABCP wording and rounding conflicts; see KI-L45 and private per-item audits. No later module was researched or produced in this sprint.

## LM5 production verification v1.11.5

Fresh full-module 2026–2027 comparison confirms unchanged normalized text, including numbers and punctuation. No LM5 correction appears in the reviewed October 2026 official notice. Four existing source discrepancy groups and seven qualifications are resolved in original teaching; see KI-L47. No new formula family, unsupported valuation or later-module production.
