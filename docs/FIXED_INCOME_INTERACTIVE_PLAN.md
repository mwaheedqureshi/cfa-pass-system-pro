# Fixed Income interactive learning plan

19 tools planned, one per module; LM1 implemented at v1.11.1 LM2 at v1.11.2, LM3 at v1.11.3 LM4 at v1.11.4 and LM5 at v1.11.5; LM6–LM19 remain unimplemented. Each draws only on the corresponding 2027 module and dependencies. Keep numerical services pure, deterministic and separate from React. Use labeled controls, keyboard operation, textual table alternatives, non-color distinctions, responsive charts and explicit assumptions.

## FI-LM1: Instrument and covenant classifier

- Purpose: Features, indenture, repayment sources, seniority and covenants; interpret coupon and yield distinctions without new calculation records.
- Inputs: Issuer, maturity, coupon, seniority, repayment source, covenant action.
- Outputs: Feature labels and covenant classification.
- Mathematical dependencies: Rule-based source taxonomy; no numeric model.
- Edge cases: Ambiguous covenant action requires context; missing repayment source.
- Proposed tests: Positive/negative covenant cases; callable versus putable rights; unknown inputs.

## FI-LM2: Cash flow and contingency explorer

- Purpose: Bullet, amortizing, floating, inflation-linked and deferred flows; callable, putable and convertible contingencies; legal and tax treatment.
- Inputs: Par, periodic rate, periods, balloon amount, reset rate, conversion price and share price.
- Outputs: Payment schedule, balances, conversion ratio/value and option rights.
- Mathematical dependencies: Level-payment annuity; interest=opening balance*rate; principal=payment-interest.
- Edge cases: Zero rate analytic limit; balloon below par; prohibit non-integer periods and zero conversion price.
- Proposed tests: Balance conservation; zero-rate limit; final principal; ratio*share price; issuer/investor option classification.

## FI-LM3: Market segment and trading navigator

- Purpose: Issuer/investor segments, indexes, issuance processes and liquidity; compare dealer bond markets with equity trading.
- Inputs: Issuer, investor mandate, instrument maturity and market stage.
- Outputs: Segment/index eligibility and trading process comparison.
- Mathematical dependencies: Source-defined segment and index criteria.
- Edge cases: Combined investor mandates; hypothetical index exclusions need labels.
- Proposed tests: Government/corporate/securitized cases; primary versus secondary; ineligible index constituents.

## FI-LM4: Repo collateral and funding lab

- Purpose: Loan and security funding, bank funding, repo collateral/margin and IG versus HY issuance; repo amount and collateral calls.
- Inputs: Collateral value, initial margin, repo rate, days/year basis, current cash liability.
- Outputs: Cash advanced, haircut, repurchase amount and variation margin.
- Mathematical dependencies: Equations 1-3 plus simple repo interest.
- Edge cases: Margin vs haircut distinct; zero days; negative rate allowed with positive repurchase; collateral shortfall sign.
- Proposed tests: 102% margin gives reciprocal cash; margin-to-haircut conversion; 30/360 interest; positive/negative margin calls.

## FI-LM5: Government issuance navigator

- Purpose: Sovereign funding, auctions, on/off-the-run trading; agencies, regional authorities and supranationals.
- Inputs: Issuer category, funding need, auction stage and issue seasoning.
- Outputs: Funding/auction/trading classification.
- Mathematical dependencies: Government issuer and market-process rules.
- Edge cases: Implicit support does not guarantee debt; on/off-run liquidity not absolute.
- Proposed tests: Sovereign/agency/local/supranational cases; on/off-run classification; corporate comparison.

## FI-LM6: Bond pricing and settlement lab

- Purpose: Discount promised cash flows; solve YTM; clean/full prices and day counts; price-feature relations and matrix interpolation.
- Inputs: Par, coupon, yield, frequency, maturity and settlement/day-count choice.
- Outputs: Cash flows, PV, YTM, full/flat price and accrued interest.
- Mathematical dependencies: PV sum, bounded monotone YTM root, fractional-period price and AI.
- Edge cases: Zero yield; negative yield > -frequency; coupon-date boundary; 30/360 vs actual/actual rules.
- Proposed tests: Par when coupon=yield; monotone price/yield; clean+AI=full; zero coupon; 43/184 versus 42/180 fractions.

## FI-LM7: Yield and spread comparator

- Purpose: Periodicity conversions, current/call/worst yields and benchmark, zero-volatility and option-adjusted spreads; do not implement an option valuation model.
- Inputs: APR frequencies, flat/full prices, coupons, call schedule, benchmark curve and supplied option cost.
- Outputs: Equivalent yield, current/call/worst yield and G/I/Z/OAS measures.
- Mathematical dependencies: Equivalent accumulation; price root; spot-discount spread root; OAS subtraction.
- Edge cases: No call schedule means no YTC; quote basis and bps explicit; OAS input supplied rather than modeled.
- Proposed tests: Equivalent APR accumulation; call-date minimum; benchmark subtraction; Z-spread reproduces price; input units.

## FI-LM8: FRN and money market quote lab

- Purpose: Quoted versus discount margin in simplified reset-date FRN valuation; discount/add-on quotes and 360/365-day comparisons.
- Inputs: MRR, QM, DM, par, reset periods, price, maturity days, quote and year basis.
- Outputs: Reset-date FRN price, inferred margin, DR/AOR and comparable 365-day yield.
- Mathematical dependencies: Simplified FRN PV; discount/add-on inversions.
- Edge cases: Flat MRR and 30/360 assumptions explicit; 360/365 choice; zero days invalid; maturity <= one year.
- Proposed tests: QM=DM gives par; rising DM lowers price; DR vs AOR denominator; quote round trip; source-error fixtures recalculated.

## FI-LM9: Spot/par/forward curve lab

- Purpose: Spot discounting, par coupon, forward no-arbitrage and curve relationships; chain forward rates into spot discounts.
- Inputs: Period spot or forward rates, cash flow schedule and coupon frequency.
- Outputs: Discount factors, par coupon, implied forwards and price with tables/curves.
- Mathematical dependencies: Spot PV, no-arbitrage accumulation and par solution.
- Edge cases: Matching period units; negative rates above -1; missing curve point; no extrapolation by default.
- Proposed tests: Spot->forward->spot round trip; flat curves coincide; price at par coupon; use 2y/3y rates for 2y1y.

## FI-LM10: Investment horizon and duration lab

- Purpose: Coupon, reinvestment and sale-price return; investment horizon versus duration; Macaulay PV weights and duration gap.
- Inputs: Coupon, price, maturity, yield/reinvestment shock, holding horizon.
- Outputs: Coupon FV, sale value, horizon return, Macaulay duration and gap.
- Mathematical dependencies: PV weights; coupon FV; horizon root; gap=duration-horizon.
- Edge cases: Horizon after maturity prohibited; zero horizon invalid; settlement fractional time; coupon-date treatment.
- Proposed tests: PV weights sum one; zero coupon duration=maturity; horizon near duration offsets small shocks; annualization.

## FI-LM11: Duration and basis point risk lab

- Purpose: Modified/approximate/money duration and PVBP; annual versus periodic units; zero, perpetuity and FRN reset properties.
- Inputs: Cash flows/yield/frequency, full price, shock size and position par.
- Outputs: Exact/approximate duration, money duration, PVBP/BPV and sensitivity graph.
- Mathematical dependencies: Macaulay/(1+y/m); symmetric price bumps; position-value scaling.
- Edge cases: Do not mix percent-par price and currency; shock >0; zero-coupon and FRN reset boundaries.
- Proposed tests: 5bp central difference converges; 1bp PVBP; currency scaling; annual vs periodic; finite perpetuity rate.

## FI-LM12: Convexity and portfolio lab

- Purpose: Convexity and linear approximation errors; money convexity; value-weighted portfolio measures and parallel-shift limitations.
- Inputs: Bond cash flows, yields, shocks, market values and per-bond duration/convexity.
- Outputs: Exact vs estimated prices, convexity and value-weighted portfolio risk.
- Mathematical dependencies: Second derivative/finite difference; annual convexity scaling; weighted means.
- Edge cases: Use full market values; no negative weights for long-only plan; positive total value; parallel-shift assumption.
- Proposed tests: Zero shock no change; error improvement for supported small shocks; 1/m^2 scaling; weights sum one; heterogeneous yield caveat.

## FI-LM13: Curve risk scenario lab

- Purpose: Curve-based effective measures with supplied repriced values; key rate sensitivities and empirical versus analytical duration.
- Inputs: Supplied PV-/PV0/PV+, curve shock, effective statistics, key rate shocks and empirical scenarios.
- Outputs: Effective measures, price changes and key rate contributions.
- Mathematical dependencies: Central differences with benchmark shock; effective price approximation; key rate summation.
- Edge cases: Repriced values supplied; no new option pricing engine; negative effective convexity valid; not every curve shock parallel.
- Proposed tests: Supplied price fixtures; negative convexity; key rate sum; YTM vs curve unit distinction; flight-to-quality interpretation.

## FI-LM14: Credit loss and spread lab

- Purpose: Default probability, exposure, recovery and loss; rating limits and spread drivers; reuse duration/convexity for spread shocks.
- Inputs: Default probability, exposure, recovery, yield spread, duration, convexity and spread shock.
- Outputs: LGD/EL, compensation comparison and approximate price change.
- Mathematical dependencies: EL=PD*exposure*(1-RR); percentage LGD for spread comparison; reuse duration/convexity.
- Edge cases: Currency loss never compared directly with bps; PD/RR in [0,1]; approximation not a complete pricing model.
- Proposed tests: PD=0 and RR=1 yield zero loss; loss currency vs rate; spread units; convexity scale; wider spreads lower price for small shocks.

## FI-LM15: Government credit evidence navigator

- Purpose: Sovereign ability/willingness to pay; qualitative/quantitative evidence; local, agency, development bank and supranational credit.
- Inputs: Issuer type, institutional factors, fiscal/external metrics and repayment support.
- Outputs: Evidence checklist and ability/willingness assessment.
- Mathematical dependencies: Qualitative factors in official source; no synthetic rating score.
- Edge cases: Missing data flags; local currency does not imply no default; implicit support not guarantee.
- Proposed tests: Ability versus willingness cases; local/revenue/agency debt; inconsistent evidence; no invented agency rating.

## FI-LM16: Corporate credit ratio and seniority lab

- Purpose: Business and financial risk, coverage/leverage/profitability ratios; secured/unsecured seniority, recovery and issuer/issue ratings.
- Inputs: Financial statements/cash flows, debt, cash, interest, collateral and ranking.
- Outputs: Profitability/coverage/leverage ratios, trend interpretation and claim order.
- Mathematical dependencies: FFO/RCF source conventions; reuse EBIT margin, interest coverage and debt/EBITDA from frozen FSA.
- Edge cases: Zero/negative EBITDA and net debt shown as not meaningful; cash-flow conventions explicit; no automatic credit rating.
- Proposed tests: FFO=256 and debt=1280 gives 20%; signed cash flows; zero denominators; ranking; recompute changed credit table.

## FI-LM17: Securitization process navigator

- Purpose: Securitization benefits, asset transfer, originator, servicer, SPE and investors; bankruptcy remoteness and funding trade-offs.
- Inputs: Originator, pool, SPE, servicer, transfer and investor funding.
- Outputs: Asset/cash flow path and bankruptcy-remoteness implications.
- Mathematical dependencies: Source-defined securitization stages and legal roles.
- Edge cases: True sale and legal isolation cannot be guaranteed from a label; synthetic case distinctions only if source supported.
- Proposed tests: Assets vs liabilities; issuer/investor benefit cases; servicer vs originator; SPE isolation explanation.

## FI-LM18: ABS credit waterfall lab

- Purpose: Covered bonds versus ABS, enhancement and credit tranching; card/solar pools and CLO cash flows/risks.
- Inputs: Pool cash/distributions, expenses, tranche principal/rates, losses and enhancement.
- Outputs: Coupon/principal allocation, junior-first loss absorption and remaining protection.
- Mathematical dependencies: Conservation and ordered allocation, source-supported credit tranching.
- Edge cases: Losses above total principal; zero available cash; covered-bond dual recourse shown separately; no invented CLO triggers.
- Proposed tests: Loss below/at/above junior tranche; cash conservation; reserve/excess-spread treatment; revolving vs amortization classification.

## FI-LM19: Mortgage pool and tranche lab

- Purpose: Prepayment and time tranching, residential mortgage features, agency/non-agency pools, CMOs/PAC-support and CMBS risks.
- Inputs: Mortgage balances/rates/months, property values, debt income/service, scheduled and early principal.
- Outputs: WAC/WAM, LTV/DTI/DSC and sequential/PAC-support scenarios.
- Mathematical dependencies: Current-balance weighted averages; reused amortization; source-defined time tranching.
- Edge cases: Zero pool balance invalid; monthly/annual income units; PAC ranges supplied; no prediction of prepayment or new PSA model.
- Proposed tests: WAC/WAM use current balance; DTI monthly income; zero debt service; sequential conservation; support exhaustion; balloon risk cases.

LM2 implemented: CashFlowContingencyExplorer is lazy-loaded with pure fixedIncomeCashFlowService. Explicit equal end periods, bounded integer counts, periodic rate, balloon, annual coupon/frequency, negative unfloored reference, index ratios and fractional conversion assumptions. Invalid inputs hide results; maturity floor is separate; contingencies classified rather than option-priced. 35 calculation/component tests; chapter selection/persistence tested separately. No new dependency.


LM3 implemented: labeled hypothetical aggregate, USD EM-sovereign and EUR corporate SRI profiles; inclusive size/maturity/rating screens, separate credit/ESG tests, entry/retention distinction, primary/secondary comparisons.33 tests (29 pure, 4 component); no percentage inputs or rounding model because classification uses rules. Combined investor needs require reading actual mandates; typical roles are not exclusive. Navigator chunk 6.76 kB/2.74 kB gzip.


LM4 implemented: RepoCollateralFundingLab with pure repoFundingService, 49 tests (42 service and seven component). Margin and rate inputs are percentages; currency values share one unit; day basis is explicit. Outputs distinguish cash advance, haircut, own-funding gap, scheduled repurchase cash and current signed collateral transfer. Optional liability override affects review only. Reverse-short cash profit adds signed interest and states excluded flows. Zero-day/rate and zero current liability/collateral limits, negative-rate positive-settlement domain, invalids, invariants, final display rounding and native focus interactions are covered. Responsive grid and narrow-viewport DOM checks; no visual-browser sign-off claimed. No new dependency or Fixed Income mixed-import notice.

LM5 government issuance navigator implemented as a lazy React component with a pure classification service. Inputs: six issuer categories, three funding needs, five stages, two pricing methods, two seasoning states and three support states. Inapplicable sovereign controls are disabled; non-sovereign issuers do not inherit treasury auction rules. Native labeled controls, live text, responsive single/two-column layout, invalid-enum checks and source-based fixtures are tested. No numeric valuation, rates or rounding model is introduced.
