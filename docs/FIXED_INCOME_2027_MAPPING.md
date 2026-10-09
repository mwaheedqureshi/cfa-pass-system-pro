# Fixed Income official 2027 curriculum mapping

Mapping milestone v1.11.0; source `Curriculum 2027/FI 2027.pdf`, 553 PDF pages, 19 modules and 51 exact official learning outcomes. The official 2027 volume controls scope; 2026 and provider material never override it. This records mapping verification only; no content production or mathematical certification.

Source SHA-256: `a26bb009cb63e72d8643657ebc3cfb21ec9e7438e51cbde47666d63a4b663b14`. Module openings independently match PDF bookmarks and chapter headings. PDF page numbers are one-based. Printed numeric pages equal PDF page minus 10, checked at every opening and end header; blank separator sheets have no printed-page claim. Glossary PDF 547-553 is reference material outside LM19.

| Module | Exact official title | PDF pages | Printed pages | LOS |
|---|---|---:|---:|---:|
| FI-LM1 | Fixed-Income Instrument Features | 13-32 | 3-22 | 2 |
| FI-LM2 | Fixed-Income Cash Flows and Types | 33-63 | 23-53 | 2 |
| FI-LM3 | Fixed-Income Issuance and Trading | 65-87 | 55-77 | 3 |
| FI-LM4 | Fixed-Income Markets for Corporate Issuers | 89-116 | 79-106 | 3 |
| FI-LM5 | Fixed-Income Markets for Government Issuers | 117-136 | 107-126 | 2 |
| FI-LM6 | Fixed-Income Bond Valuation: Prices and Yields | 137-166 | 127-156 | 3 |
| FI-LM7 | Yield and Yield Spread Measures for Fixed-Rate Bonds | 167-196 | 157-186 | 2 |
| FI-LM8 | Yield and Yield Spread Measures for Floating-Rate Instruments | 197-219 | 187-209 | 2 |
| FI-LM9 | The Term Structure of Interest Rates: Spot, Par, and Forward Curves | 221-248 | 211-238 | 3 |
| FI-LM10 | Interest Rate Risk and Return | 249-275 | 239-265 | 3 |
| FI-LM11 | Yield-Based Bond Duration Measures and Properties | 277-306 | 267-296 | 2 |
| FI-LM12 | Yield-Based Bond Convexity and Portfolio Properties | 307-329 | 297-319 | 3 |
| FI-LM13 | Curve-Based and Empirical Fixed-Income Risk Measures | 331-354 | 321-344 | 4 |
| FI-LM14 | Credit Risk | 355-392 | 345-382 | 3 |
| FI-LM15 | Credit Analysis for Government Issuers | 393-419 | 383-409 | 1 |
| FI-LM16 | Credit Analysis for Corporate Issuers | 421-451 | 411-441 | 3 |
| FI-LM17 | Fixed-Income Securitization | 453-474 | 443-464 | 2 |
| FI-LM18 | Asset-Backed Security (ABS) Instrument and Market Features | 475-505 | 465-495 | 4 |
| FI-LM19 | Mortgage-Backed Security (MBS) Instrument and Market Features | 507-545 | 497-535 | 4 |

Exact LOS are retained privately in `official-module-map.json` and per-module `coverage-matrix.json`, with opening-page citations and ordered LOS IDs. Public summaries below are original planning descriptions, not substitute official wording. Equation locators, named examples, exhibits and end-of-module question anchors remain in private source maps. Complete source extracts stay outside Git.

## FI-LM1: Fixed-Income Instrument Features

Features, indenture, repayment sources, seniority and covenants; interpret coupon and yield distinctions without new calculation records.

Dependencies: Quantitative time value of money and basic instrument terminology.

Formula families: No new formula record targeted; qualitative content and prior relationships remain covered in examples.

Located 0 named EXAMPLE blocks and 10 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 13); Features of Fixed-Income Securities (PDF 16); Issuer (PDF 18); Maturity (PDF 18); Principal (Par or Face Value) (PDF 19); Coupon Rate and Frequency (PDF 19); Seniority (PDF 20); Contingency Provisions (PDF 20); Yield Measures (PDF 21); Yield Curves (PDF 21); Bond Indentures and Covenants (PDF 24); Bond Indentures (PDF 24); Sources of Repayment (PDF 24); Bond Covenants (PDF 26); Practice Problems (PDF 30); Solutions (PDF 32).

End-of-module practice: 5 numbered items, PDF 30-31; solutions PDF 32-32. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM2: Fixed-Income Cash Flows and Types

Bullet, amortizing, floating, inflation-linked and deferred flows; callable, putable and convertible contingencies; legal and tax treatment.

Dependencies: FI-LM1.

Formula families: Level amortizing payment (PDF 39, FI-LM2-LOS1); Conversion ratio (PDF 51, FI-LM2-LOS1); Conversion value (PDF 51, FI-LM2-LOS1); Floating coupon reset (PDF 42, FI-LM2-LOS1)

Located 3 named EXAMPLE blocks and 12 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 33); Fixed-Income Cash Flow Structures (PDF 36); Amortizing Debt (PDF 37); Variable Interest Debt (PDF 42); Zero-Coupon Structures (PDF 46); Deferred Coupon Structures (PDF 46); Fixed-Income Contingency Provisions (PDF 49); Callable Bonds (PDF 49); Putable Bonds (PDF 50); Convertible Bonds (PDF 50); Legal, Regulatory, and Tax Considerations (PDF 54); Legal and Regulatory Considerations (PDF 54); Tax Considerations (PDF 57); Practice Problems (PDF 61); Solutions (PDF 63).

End-of-module practice: 5 numbered items, PDF 61-62; solutions PDF 63-63. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM3: Fixed-Income Issuance and Trading

Issuer/investor segments, indexes, issuance processes and liquidity; compare dealer bond markets with equity trading.

Dependencies: FI-LM1, FI-LM2.

Formula families: No new formula record targeted; qualitative content and prior relationships remain covered in examples.

Located 4 named EXAMPLE blocks and 6 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 65); Fixed-Income Segments, Issuers, and Investors (PDF 67); Fixed-Income Indexes (PDF 76); Primary and Secondary Fixed-Income Markets (PDF 81); Primary Fixed-Income Markets (PDF 81); Secondary Fixed-Income Markets (PDF 83); Practice Problems (PDF 86); Solutions (PDF 87).

End-of-module practice: 5 numbered items, PDF 86-86; solutions PDF 87-87. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM4: Fixed-Income Markets for Corporate Issuers

Loan and security funding, bank funding, repo collateral/margin and IG versus HY issuance; repo amount and collateral calls.

Dependencies: FI-LM1, FI-LM2, FI-LM3.

Formula families: Repo initial margin (PDF 99, FI-LM4-LOS2); Repo haircut (PDF 100, FI-LM4-LOS2); Repo variation margin (PDF 100, FI-LM4-LOS2); Repo repurchase amount (PDF 100, FI-LM4-LOS2)

Located 0 named EXAMPLE blocks and 10 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 89); Short-Term Funding Alternatives (PDF 92); External Loan Financing (PDF 92); External, Security-Based Financing (PDF 94); Short-Term Funding Alternatives for Financial Institutions (PDF 94); Repurchase Agreements (PDF 98); Repurchase Agreement Applications and Benefits (PDF 101); Risks Associated with Repurchase Agreements (PDF 104); Long-Term Corporate Debt (PDF 107); Similarities between Long-Term Investment-Grade and High-Yield Issuance (PDF 108); Differences between IG and HY Issuance (PDF 108); Practice Problems (PDF 114); Solutions (PDF 116).

End-of-module practice: 6 numbered items, PDF 114-115; solutions PDF 116-116. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM5: Fixed-Income Markets for Government Issuers

Sovereign funding, auctions, on/off-the-run trading; agencies, regional authorities and supranationals.

Dependencies: FI-LM3, FI-LM4.

Formula families: No new formula record targeted; qualitative content and prior relationships remain covered in examples.

Located 0 named EXAMPLE blocks and 2 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 117); Sovereign Debt (PDF 119); Sovereign Debt Issuance and Trading (PDF 126); Non-Sovereign, Quasi-Government, and Supranational Agency Debt (PDF 130); Government Agencies (PDF 131); Local and Regional Government Authorities (PDF 131); Supranational Organizations (PDF 132); Practice Problems (PDF 135); Solutions (PDF 136).

End-of-module practice: 6 numbered items, PDF 135-135; solutions PDF 136-136. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM6: Fixed-Income Bond Valuation: Prices and Yields

Discount promised cash flows; solve YTM; clean/full prices and day counts; price-feature relations and matrix interpolation.

Dependencies: FI-LM1, FI-LM2.

Formula families: Bond present value and YTM inversion (PDF 142, FI-LM6-LOS1); Full/flat price bridge (PDF 146, FI-LM6-LOS1); Accrued interest (PDF 147, FI-LM6-LOS1); Between-coupon full price (PDF 148, FI-LM6-LOS1)

Located 7 named EXAMPLE blocks and 11 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 137); Bond Pricing and the Time Value of Money (PDF 141); Bond Pricing with a Market Discount Rate (PDF 142); Yield-to-Maturity (PDF 144); Flat Price, Accrued Interest, and the Full Price (PDF 146); Relationships between Bond Prices and Bond Features (PDF 153); Inverse Relationship (PDF 154); Coupon Effect (PDF 154); Maturity Effect (PDF 155); Constant-Yield Price Trajectory (PDF 155); Convexity Effect (PDF 156); Matrix Pricing (PDF 158); Matrix Pricing Process (PDF 159); Practice Problems (PDF 163); Solutions (PDF 165).

End-of-module practice: 7 numbered items, PDF 163-164; solutions PDF 165-166. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM7: Yield and Yield Spread Measures for Fixed-Rate Bonds

Periodicity conversions, current/call/worst yields and benchmark, zero-volatility and option-adjusted spreads; do not implement an option valuation model.

Dependencies: FI-LM6.

Formula families: APR periodicity conversion (PDF 172, FI-LM7-LOS1); Current yield (PDF 175, FI-LM7-LOS2); Yield to call (PDF 179, FI-LM7-LOS2); Yield to worst selection (PDF 180, FI-LM7-LOS2); G-spread (PDF 184, FI-LM7-LOS2); I-spread (PDF 185, FI-LM7-LOS2); Z-spread discounting (PDF 187, FI-LM7-LOS2); OAS decomposition (PDF 188, FI-LM7-LOS2)

Located 9 named EXAMPLE blocks and 8 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 167); Periodicity and Annualized Yields (PDF 170); Other Yield Measures, Conventions, and Accounting for Embedded Options (PDF 175); Other Yield Measures and Conventions (PDF 175); Bonds with Embedded Options (PDF 178); Yield Spread Measures for Fixed-Rate Bonds and Matrix Pricing (PDF 183); Yield Spreads over Benchmark Rates (PDF 183); Yield Spreads over the Benchmark Yield Curve (PDF 187); Practice Problems (PDF 193); Solutions (PDF 195).

End-of-module practice: 5 numbered items, PDF 193-194; solutions PDF 195-196. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM8: Yield and Yield Spread Measures for Floating-Rate Instruments

Quoted versus discount margin in simplified reset-date FRN valuation; discount/add-on quotes and 360/365-day comparisons.

Dependencies: FI-LM4, FI-LM6, FI-LM7.

Formula families: Simplified FRN pricing (PDF 202, FI-LM8-LOS1); Money market discount quote and inversion (PDF 207, FI-LM8-LOS2); Money market add-on quote and inversion (PDF 208, FI-LM8-LOS2)

Located 4 named EXAMPLE blocks and 3 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 197); Yield and Yield Spread Measures for Floating-Rate Notes (PDF 200); Yield and Yield Spread Measures for Floating-Rate Instruments (PDF 200); Yield Measures for Money Market Instruments (PDF 207); Practice Problems (PDF 216); Solutions (PDF 218).

End-of-module practice: 7 numbered items, PDF 216-217; solutions PDF 218-219. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM9: The Term Structure of Interest Rates: Spot, Par, and Forward Curves

Spot discounting, par coupon, forward no-arbitrage and curve relationships; chain forward rates into spot discounts.

Dependencies: FI-LM6, FI-LM7.

Formula families: Spot-rate bond price (PDF 227, FI-LM9-LOS1); Par coupon from spot discounts (PDF 231, FI-LM9-LOS2); Forward rate from two spots (PDF 233, FI-LM9-LOS2); Spot/forward accumulation chain (PDF 235, FI-LM9-LOS2)

Located 4 named EXAMPLE blocks and 10 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 221); Maturity Structure of Interest Rates and Spot Rates (PDF 224); Maturity Structure of Interest Rates (PDF 224); Bond Pricing Using Spot Rates (PDF 226); Par and Forward Rates (PDF 231); Par Rates from Spot Rates (PDF 231); Forward Rates from Spot Rates (PDF 232); Spot Rates from Forward Rates and Bond Pricing with Forward Rates (PDF 234); Spot, Par, and Forward Yield Curves and Interpreting Their Relationship (PDF 238); Practice Problems (PDF 244); Solutions (PDF 247).

End-of-module practice: 9 numbered items, PDF 244-246; solutions PDF 247-248. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM10: Interest Rate Risk and Return

Coupon, reinvestment and sale-price return; investment horizon versus duration; Macaulay PV weights and duration gap.

Dependencies: FI-LM6, FI-LM9.

Formula families: Reinvested coupon value (PDF 254, FI-LM10-LOS1); Annualized horizon return (PDF 255, FI-LM10-LOS1); Macaulay duration (PDF 266, FI-LM10-LOS3); Duration gap (PDF 263, FI-LM10-LOS2)

Located 5 named EXAMPLE blocks and 3 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 249); Sources of Return from Investing in a Fixed-Rate Bond (PDF 253); Investment Horizon and Interest Rate Risk (PDF 259); Macaulay Duration (PDF 265); Practice Problems (PDF 272); Solutions (PDF 274).

End-of-module practice: 8 numbered items, PDF 272-273; solutions PDF 274-275. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM11: Yield-Based Bond Duration Measures and Properties

Modified/approximate/money duration and PVBP; annual versus periodic units; zero, perpetuity and FRN reset properties.

Dependencies: FI-LM6, FI-LM10.

Formula families: Modified duration and annualization (PDF 282, FI-LM11-LOS1); Duration price-change approximation (PDF 282, FI-LM11-LOS1); Approximate modified duration (PDF 285, FI-LM11-LOS1); Money duration and currency change (PDF 292, FI-LM11-LOS1); PVBP central difference (PDF 292, FI-LM11-LOS1); Basis point value from money duration (PDF 292, FI-LM11-LOS1); Perpetuity Macaulay duration (PDF 293, FI-LM11-LOS2); FRN time-to-reset duration (PDF 294, FI-LM11-LOS2)

Located 2 named EXAMPLE blocks and 6 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 277); Modified Duration (PDF 280); Approximate Modified Duration (PDF 284); Money Duration and Price Value of a Basis Point (PDF 291); Yield Duration of Zero-Coupon and Perpetual Bonds (PDF 293); Duration of Floating-Rate Notes and Loans (PDF 293); Properties of Duration (PDF 298); Practice Problems (PDF 303); Solutions (PDF 305).

End-of-module practice: 7 numbered items, PDF 303-304; solutions PDF 305-306. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM12: Yield-Based Bond Convexity and Portfolio Properties

Convexity and linear approximation errors; money convexity; value-weighted portfolio measures and parallel-shift limitations.

Dependencies: FI-LM10, FI-LM11.

Formula families: Cash-flow convexity and annualization (PDF 313, FI-LM12-LOS1); Approximate convexity (PDF 313, FI-LM12-LOS1); Duration-convexity price change (PDF 312, FI-LM12-LOS2); Money convexity (PDF 318, FI-LM12-LOS2); Currency duration-convexity change (PDF 318, FI-LM12-LOS2); Portfolio duration (PDF 321, FI-LM12-LOS3); Portfolio convexity (PDF 321, FI-LM12-LOS3)

Located 2 named EXAMPLE blocks and 7 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 307); Bond Convexity and Convexity Adjustment (PDF 311); Bond Risk and Return Using Duration and Convexity (PDF 317); Portfolio Duration and Convexity (PDF 321); Practice Problems (PDF 326); Solutions (PDF 328).

End-of-module practice: 9 numbered items, PDF 326-327; solutions PDF 328-329. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM13: Curve-Based and Empirical Fixed-Income Risk Measures

Curve-based effective measures with supplied repriced values; key rate sensitivities and empirical versus analytical duration.

Dependencies: FI-LM2, FI-LM9, FI-LM11, FI-LM12.

Formula families: Effective duration (PDF 337, FI-LM13-LOS1); Effective convexity (PDF 337, FI-LM13-LOS1); Effective duration-convexity change (PDF 341, FI-LM13-LOS2); Key rate sensitivity (PDF 344, FI-LM13-LOS3); Key rate duration sum (PDF 344, FI-LM13-LOS3)

Located 4 named EXAMPLE blocks and 7 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 331); Curve-Based Interest Rate Risk Measures (PDF 335); Bond Risk and Return Using Curve-Based Duration and Convexity (PDF 340); Key Rate Duration as a Measure of Yield Curve Risk (PDF 343); Empirical Duration (PDF 347); Practice Problems (PDF 352); Solutions (PDF 354).

End-of-module practice: 8 numbered items, PDF 352-353; solutions PDF 354-354. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM14: Credit Risk

Default probability, exposure, recovery and loss; rating limits and spread drivers; reuse duration/convexity for spread shocks.

Dependencies: FI-LM7, FI-LM11, FI-LM12.

Formula families: Loss given default (PDF 364, FI-LM14-LOS1); Expected loss (PDF 364, FI-LM14-LOS1); Credit spread expected-loss approximation (PDF 364, FI-LM14-LOS1)

Located 8 named EXAMPLE blocks and 11 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 355); Sources of Credit Risk (PDF 358); Sources of Credit Risk (PDF 360); Measuring Credit Risk (PDF 363); Credit Rating Agencies and Credit Ratings (PDF 369); Credit Ratings (PDF 370); Credit Rating Considerations (PDF 371); Factors Impacting Yield Spreads (PDF 375); Macroeconomic Factors (PDF 375); Market Factors (PDF 378); Issuer-Specific Factors (PDF 379); The Price Impact of Spread Changes (PDF 381); Practice Problems (PDF 389); Solutions (PDF 391).

End-of-module practice: 6 numbered items, PDF 389-390; solutions PDF 391-392. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM15: Credit Analysis for Government Issuers

Sovereign ability/willingness to pay; qualitative/quantitative evidence; local, agency, development bank and supranational credit.

Dependencies: FI-LM5, FI-LM14.

Formula families: No new formula record targeted; qualitative content and prior relationships remain covered in examples.

Located 13 named EXAMPLE blocks and 7 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 393); Sovereign Credit Analysis (PDF 396); Qualitative Factors (PDF 397); Quantitative Factors (PDF 401); Non-Sovereign Credit Risk (PDF 409); Non-Sovereign Government Debt (PDF 409); Agencies (PDF 410); Government Sector Banks and Development Financing Institutions (PDF 410); Supranational Issuers (PDF 411); Regional Government Issuers (PDF 411); Practice Problems (PDF 416); Solutions (PDF 418).

End-of-module practice: 6 numbered items, PDF 416-417; solutions PDF 418-419. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM16: Credit Analysis for Corporate Issuers

Business and financial risk, coverage/leverage/profitability ratios; secured/unsecured seniority, recovery and issuer/issue ratings.

Dependencies: FI-LM14.

Formula families: Funds from operations (PDF 432, FI-LM16-LOS2); Retained cash flow (PDF 432, FI-LM16-LOS2); RCF to net debt (PDF 432, FI-LM16-LOS2); FFO to debt (PDF 438, FI-LM16-LOS2)

Located 7 named EXAMPLE blocks and 6 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 421); Assessing Corporate Creditworthiness (PDF 424); Qualitative Factors (PDF 424); Financial Ratios in Corporate Credit Analysis (PDF 431); Seniority Rankings, Recovery Rates, and Credit Ratings (PDF 438); Seniority Rankings (PDF 439); Secured versus Unsecured Debt (PDF 439); Recovery Rates (PDF 441); Issuer and Issue Ratings (PDF 443); Practice Problems (PDF 447); Solutions (PDF 450).

End-of-module practice: 9 numbered items, PDF 447-449; solutions PDF 450-451. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM17: Fixed-Income Securitization

Securitization benefits, asset transfer, originator, servicer, SPE and investors; bankruptcy remoteness and funding trade-offs.

Dependencies: FI-LM2, FI-LM3, FI-LM14.

Formula families: No new formula record targeted; qualitative content and prior relationships remain covered in examples.

Located 2 named EXAMPLE blocks and 9 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 453); The Benefits of Securitization (PDF 456); Benefits to Issuers (PDF 458); Benefits to Investors (PDF 459); Benefits to Economies and Financial Markets (PDF 460); The Securitization Process (PDF 462); An Example of a Securitization (PDF 463); Parties to a Securitization (PDF 466); The Role of the SPE (PDF 467); Practice Problems (PDF 470); Solutions (PDF 473).

End-of-module practice: 9 numbered items, PDF 470-472; solutions PDF 473-474. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM18: Asset-Backed Security (ABS) Instrument and Market Features

Covered bonds versus ABS, enhancement and credit tranching; card/solar pools and CLO cash flows/risks.

Dependencies: FI-LM14, FI-LM17.

Formula families: No new formula record targeted; qualitative content and prior relationships remain covered in examples.

Located 6 named EXAMPLE blocks and 9 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 475); Covered Bonds (PDF 478); ABS Structures to Address Credit Risk (PDF 482); Credit Enhancement (PDF 482); Credit Tranching (PDF 484); Non-Mortgage Asset-Backed Securities (PDF 489); Credit Card Receivable ABS (PDF 489); Solar ABS (PDF 492); Collateralized Debt Obligations (PDF 495); Generic CLO Structure (PDF 497); Practice Problems (PDF 502); Solutions (PDF 504).

End-of-module practice: 12 numbered items, PDF 502-503; solutions PDF 504-505. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## FI-LM19: Mortgage-Backed Security (MBS) Instrument and Market Features

Prepayment and time tranching, residential mortgage features, agency/non-agency pools, CMOs/PAC-support and CMBS risks.

Dependencies: FI-LM2, FI-LM13, FI-LM17, FI-LM18.

Formula families: Loan to value (PDF 516, FI-LM19-LOS2); Debt to income (PDF 518, FI-LM19-LOS2); Weighted average coupon (PDF 523, FI-LM19-LOS3); Weighted average maturity (PDF 524, FI-LM19-LOS3); Debt service coverage (PDF 533, FI-LM19-LOS4)

Located 5 named EXAMPLE blocks and 8 numbered exhibit labels; these are locator counts, not all inline worked calculations, knowledge checks or continued-table panels. Section and page coverage: Introduction (PDF 507); Time Tranching (PDF 512); Prepayment Risk (PDF 512); Mortgage Loans and Their Characteristic Features (PDF 516); Agency and Non-Agency RMBS (PDF 518); Mortgage Contingency Features (PDF 519); Residential Mortgage-Backed Securities (RMBS) (PDF 522); Mortgage Pass-Through Securities (PDF 522); Collateralized Mortgage Obligations (CMOs) (PDF 524); Other CMO Structures (PDF 527); Commercial Mortgage-Backed Securities (CMBS) (PDF 530); CMBS Structure (PDF 531); CMBS Risks (PDF 532); Practice Problems (PDF 537); Solutions (PDF 542).

End-of-module practice: 13 numbered items, PDF 537-541; solutions PDF 542-545. Opening self-assessment and in-module checks are additional coverage, never counted as new bank items.

## Production status v1.11.2

The source map remains authoritative. FI-LM1 and FI-LM2 are produced and independently verified (2/19 modules, 4/51 LOS); LM3-LM19 retain their original mappings and pending production state. See release notes and the target manifest for actual counts.
