# Fixed Income formula target map

63 source-supported new-record candidates; estimates only. Algebraic rearrangements are one family. Existing Quantitative PV/annuity and FSA EBIT margin, interest coverage and debt/EBITDA records are reuse candidates, never silently duplicated or modified. Source equation locators are independent of record targets: LM10 closed-form Macaulay is an alternative evaluation, not a second canonical duration; LM14 equations 3-6 reuse LM11/12. LM19 mortgage payment reuses LM2. Production must reconcile exact definitions, units and reuse IDs before acceptance.

| Target | Family | Source PDF | LOS |
|---|---|---:|---|
| fi-02-formula-target-01 | Level amortizing payment | 39 | FI-LM2-LOS1 |
| fi-02-formula-target-02 | Conversion ratio | 51 | FI-LM2-LOS1 |
| fi-02-formula-target-03 | Conversion value | 51 | FI-LM2-LOS1 |
| fi-02-formula-target-04 | Floating coupon reset | 42 | FI-LM2-LOS1 |
| fi-04-formula-target-01 | Repo initial margin | 99 | FI-LM4-LOS2 |
| fi-04-formula-target-02 | Repo haircut | 100 | FI-LM4-LOS2 |
| fi-04-formula-target-03 | Repo variation margin | 100 | FI-LM4-LOS2 |
| fi-04-formula-target-04 | Repo repurchase amount | 100 | FI-LM4-LOS2 |
| fi-06-formula-target-01 | Bond present value and YTM inversion | 142 | FI-LM6-LOS1 |
| fi-06-formula-target-02 | Full/flat price bridge | 146 | FI-LM6-LOS1 |
| fi-06-formula-target-03 | Accrued interest | 147 | FI-LM6-LOS1 |
| fi-06-formula-target-04 | Between-coupon full price | 148 | FI-LM6-LOS1 |
| fi-07-formula-target-01 | APR periodicity conversion | 172 | FI-LM7-LOS1 |
| fi-07-formula-target-02 | Current yield | 175 | FI-LM7-LOS2 |
| fi-07-formula-target-03 | Yield to call | 179 | FI-LM7-LOS2 |
| fi-07-formula-target-04 | Yield to worst selection | 180 | FI-LM7-LOS2 |
| fi-07-formula-target-05 | G-spread | 184 | FI-LM7-LOS2 |
| fi-07-formula-target-06 | I-spread | 185 | FI-LM7-LOS2 |
| fi-07-formula-target-07 | Z-spread discounting | 187 | FI-LM7-LOS2 |
| fi-07-formula-target-08 | OAS decomposition | 188 | FI-LM7-LOS2 |
| fi-08-formula-target-01 | Simplified FRN pricing | 202 | FI-LM8-LOS1 |
| fi-08-formula-target-02 | Money market discount quote and inversion | 207 | FI-LM8-LOS2 |
| fi-08-formula-target-03 | Money market add-on quote and inversion | 208 | FI-LM8-LOS2 |
| fi-09-formula-target-01 | Spot-rate bond price | 227 | FI-LM9-LOS1 |
| fi-09-formula-target-02 | Par coupon from spot discounts | 231 | FI-LM9-LOS2 |
| fi-09-formula-target-03 | Forward rate from two spots | 233 | FI-LM9-LOS2 |
| fi-09-formula-target-04 | Spot/forward accumulation chain | 235 | FI-LM9-LOS2 |
| fi-10-formula-target-01 | Reinvested coupon value | 254 | FI-LM10-LOS1 |
| fi-10-formula-target-02 | Annualized horizon return | 255 | FI-LM10-LOS1 |
| fi-10-formula-target-03 | Macaulay duration | 266 | FI-LM10-LOS3 |
| fi-10-formula-target-04 | Duration gap | 263 | FI-LM10-LOS2 |
| fi-11-formula-target-01 | Modified duration and annualization | 282 | FI-LM11-LOS1 |
| fi-11-formula-target-02 | Duration price-change approximation | 282 | FI-LM11-LOS1 |
| fi-11-formula-target-03 | Approximate modified duration | 285 | FI-LM11-LOS1 |
| fi-11-formula-target-04 | Money duration and currency change | 292 | FI-LM11-LOS1 |
| fi-11-formula-target-05 | PVBP central difference | 292 | FI-LM11-LOS1 |
| fi-11-formula-target-06 | Basis point value from money duration | 292 | FI-LM11-LOS1 |
| fi-11-formula-target-07 | Perpetuity Macaulay duration | 293 | FI-LM11-LOS2 |
| fi-11-formula-target-08 | FRN time-to-reset duration | 294 | FI-LM11-LOS2 |
| fi-12-formula-target-01 | Cash-flow convexity and annualization | 313 | FI-LM12-LOS1 |
| fi-12-formula-target-02 | Approximate convexity | 313 | FI-LM12-LOS1 |
| fi-12-formula-target-03 | Duration-convexity price change | 312 | FI-LM12-LOS2 |
| fi-12-formula-target-04 | Money convexity | 318 | FI-LM12-LOS2 |
| fi-12-formula-target-05 | Currency duration-convexity change | 318 | FI-LM12-LOS2 |
| fi-12-formula-target-06 | Portfolio duration | 321 | FI-LM12-LOS3 |
| fi-12-formula-target-07 | Portfolio convexity | 321 | FI-LM12-LOS3 |
| fi-13-formula-target-01 | Effective duration | 337 | FI-LM13-LOS1 |
| fi-13-formula-target-02 | Effective convexity | 337 | FI-LM13-LOS1 |
| fi-13-formula-target-03 | Effective duration-convexity change | 341 | FI-LM13-LOS2 |
| fi-13-formula-target-04 | Key rate sensitivity | 344 | FI-LM13-LOS3 |
| fi-13-formula-target-05 | Key rate duration sum | 344 | FI-LM13-LOS3 |
| fi-14-formula-target-01 | Loss given default | 364 | FI-LM14-LOS1 |
| fi-14-formula-target-02 | Expected loss | 364 | FI-LM14-LOS1 |
| fi-14-formula-target-03 | Credit spread expected-loss approximation | 364 | FI-LM14-LOS1 |
| fi-16-formula-target-01 | Funds from operations | 432 | FI-LM16-LOS2 |
| fi-16-formula-target-02 | Retained cash flow | 432 | FI-LM16-LOS2 |
| fi-16-formula-target-03 | RCF to net debt | 432 | FI-LM16-LOS2 |
| fi-16-formula-target-04 | FFO to debt | 438 | FI-LM16-LOS2 |
| fi-19-formula-target-01 | Loan to value | 516 | FI-LM19-LOS2 |
| fi-19-formula-target-02 | Debt to income | 518 | FI-LM19-LOS2 |
| fi-19-formula-target-03 | Weighted average coupon | 523 | FI-LM19-LOS3 |
| fi-19-formula-target-04 | Weighted average maturity | 524 | FI-LM19-LOS3 |
| fi-19-formula-target-05 | Debt service coverage | 533 | FI-LM19-LOS4 |

Conventions to verify: annual versus periodic yield and duration, convexity divided by frequency squared, decimal versus bps shocks, money versus percent-par measures, full price for risk statistics, benchmark curve versus YTM bumps, current mortgage balance weights and monthly income for DTI. Each record needs variables, meaning, intuition, original worked example, common mistake, classification and verified lesson/LOS relationship. Source-inconsistent arithmetic is recorded in the change analysis; never copy an example result without recalculation.

LM2 v1.11.2: target01 reuses unchanged Quantitative loan-payment-04 (PDF39); target02 adds conversion-ratio-fi-02 and target03 conversion-value-fi-02 (PDF51); target04 adds floating-coupon-fi-02 (PDF42–43). Three new records and one reused, rather than four new. Period/frequency, decimal/bps, currency/share units and final-only rounding verified. Partial amortization uses existing PV/annuity concepts; indexation taught without padding formula counts.

LM3 v1.11.3: zero explicit source equations and zero new formula records, matching the approved target. Percentage weights and elapsed-time illustrations are independently recalculated without adding duplicate elementary arithmetic records. Aggregate formula inventory remains 400.


LM4 v1.11.4: four new records implement initial margin (PDF99 Eq1), haircut (PDF100 Eq2), variation margin (PDF100 Eq3), and the unnumbered simple repurchase relation (PDF99–100). Algebraic inversions stay within their family. Existing ebit-interest-coverage-fsa-11 is reused unchanged for the covenant example (PDF110), never duplicated. Percent/decimal, day basis, sign, current liability and collateral-value/face distinctions are independently verified. Aggregate formula inventory 404.
