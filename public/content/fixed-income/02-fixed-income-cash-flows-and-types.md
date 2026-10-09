# Fixed-Income Cash Flows and Types

A bond's payment promise has three layers: the cash-flow schedule, the contractual rights that can change it, and the legal and tax framework around the claim. Read all three before comparing yields. Amounts below are original teaching illustrations in a common currency; rates and dates are explicitly stated. Tax rules are hypothetical, rather than advice about a current jurisdiction.

## Official learning outcomes

- describe common cash flow structures of fixed-income instruments and contrast cash flow contingency provisions that benefit issuers and investors
- describe how legal, regulatory, and tax considerations affect the issuance and trading of fixed-income securities

## 1. Follow principal and interest separately

A **bullet** pays interest during its life and outstanding principal at maturity. A **fully amortizing** instrument repays all principal through scheduled payments. A **partially amortizing** instrument leaves a final balloon. These are principal patterns; a floating coupon does not itself imply amortization.

For level-payment amortization, reuse the Quantitative Methods loan-payment formula: `PMT = P × r / [1 − (1+r)^−N]`. Here `r` is a rate per payment period and `N` counts those periods. Interest is opening principal times `r`; principal repayment is payment minus interest. At zero interest use `P/N`. Ordinary payments occur at period ends, with no fees, irregular dates, defaults or prepayments assumed.

For a final balloon `B`, discount it first. Apply the same existing annuity formula to `P − B/(1+r)^N`, then add `B` to the last regular payment. Using `P−B` instead of subtracting the **present value** of the balloon understates the financed amount at a positive rate.

### Worked example 1 — Bullet receipts

Par is 2,000, the annual coupon is 6%, payments are semiannual, and there are four payment dates. Each coupon is `2,000 × 0.06/2 = 60`. Receipts are 60, 60, 60 and **2,060**. The last receipt combines coupon and principal; 2,120 would incorrectly add an annual coupon to a semiannual date.

### Worked example 2 — Fully amortizing schedule

Borrow 1,200 for three end-of-period payments at 2% per period. The level payment is **416.105607**, rounded to 416.11 for display. Keep full precision in the schedule; displayed cents may not sum exactly.

### Exhibit 1 — Three-period amortization, full precision behind displayed cents

| Period | Opening principal | Interest | Principal returned | Total payment | Closing principal |
|---|---:|---:|---:|---:|---:|
| 1 | 1,200.00 | 24.00 | 392.11 | 416.11 | 807.89 |
| 2 | 807.89 | 16.16 | 399.95 | 416.11 | 407.95 |
| 3 | 407.95 | 8.16 | 407.95 | 416.11 | 0.00 |

Early principal repayment reduces outstanding exposure to the issuer. It also returns cash sooner for reinvestment. A level payment does not mean level interest: interest falls as the opening balance falls, while principal repayment rises.

### Worked example 3 — Partial amortization and a balloon

Keep the same 1,200, 2% and three periods, but leave 600 as a balloon. Its present value is `600/1.02^3 = 565.393401`. The regular annuity finances **634.606599**, giving a payment of **220.052804**. Receipts are 220.052804, 220.052804 and **820.052804**. The final amount includes the 600 balloon. At a zero rate the regular payment would instead be `(1,200−600)/3 = 200`, with a final receipt of 800.

A **sinking fund** requires scheduled provision for retiring principal, potentially through a trustee, escrow and selection of bonds for retirement. Read whether retirement is at a stated price and how individual bonds are selected. In a simple **sequential waterfall**, collected principal first retires the senior tranche, then flows to junior tranches under the specified priority. This introduces cash-flow allocation; detailed securitization analysis belongs to later modules.

## 2. Identify what causes the coupon to change

An FRN normally resets to a stated annual reference rate plus a contract spread. Convert spread basis points to a decimal by dividing by 10,000. Then divide the annual coupon by payment frequency. Reference rates can be negative: do not silently insert a floor. Market-required credit spreads can change without rewriting the contractual spread.

A **scheduled step-up** increases the rate on stated dates. A **credit-linked** coupon changes when the contract's credit metric or rating condition is met. This is an explicit contingent spread, distinct from a plain FRN's fixed spread. Bands must assign boundary observations unambiguously.

**Payment in kind (PIK)** adds the specified interest to principal instead of delivering current cash. **Sustainability-linked** debt adjusts terms if stated performance targets are missed. A **green use-of-proceeds** issue instead designates how funds are used; the two concepts are not interchangeable.

### Worked example 4 — Negative reference rate and reset

On 80,000 par, a −0.50% annual reference plus 150 bp gives **1.00%**. A quarterly coupon is **200**. If the reference rises to 1.00%, the combined annual rate becomes 2.50% and the next coupon becomes **500**. Assume unchanged par, equal regular periods, no floor, and reset inputs applying to the stated payment.

### Worked example 5 — PIK and a performance step-up

A 500 debt balance capitalizes a stated annual 8% PIK charge: **40** is added, making principal **540**, with no cash interest paid that year. Separately, a 2,000 cash-pay issue increases its annual coupon from 4% to 4.50% after a missed sustainability target. Annual cash rises from **80 to 90**. Do not capitalize this cash step-up merely because it is contingent.

### Exhibit 2 — Coupon mechanisms and the relevant trigger

| Mechanism | What changes? | Trigger or basis | Main reading task |
|---|---|---|---|
| Plain floating | Coupon rate | Reference rate plus contract spread | Check reset timing, frequency and any stated floor |
| Scheduled step-up | Coupon rate | Predetermined date | Read the schedule |
| Credit-linked | Coupon or spread | Specified credit condition | Check nonoverlapping boundaries |
| PIK | Outstanding principal | Capitalized interest terms | Separate debt accrual from cash received |
| Sustainability-linked | Stated financial terms | Performance target | Distinguish targets from use of proceeds |
| Capital-indexed | Principal and coupon amount | Price index ratio | Adjust principal before calculating coupon |

## 3. Indexation, zero coupons and deferral

For a **capital-indexed** structure, adjust principal using `current index/base index`, then apply the fixed coupon rate to that adjusted principal. An **interest-indexed** structure indexes interest while keeping nominal principal unchanged. Deflation can reduce an indexed coupon. Some contracts floor maturity repayment at original par; that floor is an explicit contractual assumption and does not necessarily floor each coupon. Indexation is not protection against issuer default.

### Worked example 6 — Inflation, deflation and an explicit floor

Base principal is 1,000 and base index is 200. At index 204, adjusted principal is **1,020**; a 2% annual coupon paid semiannually gives **10.20**. At index 190, adjusted principal is **950**, giving **9.50**. Assume the contract separately floors maturity principal at original par: a final index of 190 would then repay 1,000 principal, despite a coupon computed on 950. Retain the exact index ratio until the final currency rounding.

**Zero-coupon** debt has no periodic interest cash flows, so no interim coupon reinvestment requirement. A discount issue at positive yield delivers its interest return through the purchase-price-to-redemption difference. Its market price and issuer credit risk remain. Separating a bond's coupon and principal payments can create zero-coupon strips.

**Deferred coupon** debt pays no coupons initially and begins specified coupons later, often at a higher stated later rate. Deferral alone does not mean interest is capitalized into principal. That needs a PIK or other explicit accrual term.

### Worked example 7 — Stated deferral without PIK

A 1,000 instrument has four semiannual dates and no coupon at dates 1 and 2. Its later annual coupon is 6%, paid semiannually. Receipts are **0, 0, 30 and 1,030**, totaling **1,060**. Principal stays 1,000 until maturity. There are no unstated coupons to add for the first two dates.

## 4. Ask who controls a contingency

A **call** gives the issuer the redemption choice under specified dates and prices. When rates fall, refinancing may benefit the issuer and force the investor to reinvest at lower rates. The call can limit price appreciation. Investors generally demand a higher yield than on otherwise identical straight debt. A protection period restricts the ordinary call during a stated interval. A **make-whole** provision computes a benchmark-based redemption amount, which is usually less attractive to the issuer than a cheap fixed-price call; it does not remove the need to read the formula and terms.

A **put** gives the holder a redemption choice. When rates rise, the right can support the bond's value. A valuable put generally raises price and lowers required yield compared with otherwise identical straight debt, while exposing the issuer to potential refinancing needs. Neither right guarantees payment by a defaulting issuer.

A **convertible** lets the holder exchange debt for equity under stated terms. A valuable equity right can support a lower coupon; conversion can dilute existing shareholders. The issue may also contain a call. Conversion ratio is par divided by conversion price; conversion value is that ratio times the current share price. Conversion value is not the complete bond price, and it does not by itself mandate exercise.

A **warrant** is an equity purchase right that may be issued with a bond and be separately tradable. It differs from an embedded conversion right. A **contingent convertible (CoCo)** can convert or suffer write-down automatically on a specified contractual event, often a regulatory capital trigger. A stock-price decline alone is not the trigger unless the actual contract expressly makes it one. Do not apply a universal yield ranking across securities with different credit and option terms.

### Worked example 8 — Call quote and holder put

An issuer can call at 102 per 100 of par. For a 5,000 position, redemption principal is **5,100**, before any separately specified interest. The right belongs to the issuer. In a different contract, the holder can put at par on a stated date: that holder may demand **5,000** principal under those terms. These amounts identify redemption cash; they do not price either embedded option.

### Worked example 9 — Conversion ratio and value

Par 1,200 divided by conversion price 40 gives **30 shares per bond**. At stock price 50, conversion value is **1,500**. For another bond with par 1,000, conversion price 42 and stock price 35, keep the ratio `1,000/42` unrounded: conversion value is **833.33**, not 833.35 obtained from prematurely rounding the ratio to 23.81. Fractional share entitlement is assumed for the calculation; settlement rounding follows the actual contract.

### Exhibit 3 — Contingencies, control and tradeoffs

| Provision | Who controls or triggers it? | Investor implication | Issuer implication |
|---|---|---|---|
| Call | Issuer chooses within terms | Upside can be capped; reinvestment risk | Refinancing flexibility |
| Put | Holder chooses within terms | Redemption protection, subject to credit risk | Potential refinancing need |
| Conversion | Holder exercises equity exchange | Equity upside plus debt/option complexity | Potential dilution; possibly lower coupon |
| Warrant | Holder exercises separate equity purchase right | Potentially detachable equity exposure | Equity issuance under warrant terms |
| CoCo | Specified contract event | Automatic conversion or loss absorption | Capital support under trigger terms |

## 5. Read the issuance and ownership framework

Legal and regulatory requirements govern eligibility, disclosure, issuance and trading. An issuer's home jurisdiction and the market of issue help identify **domestic** versus **foreign** issues. A foreign issuer can access another country's domestic market, normally in that market's currency and under its framework. A **Eurobond** is an international market issue: the name does not require euro denomination. Cross-border markets may have different or fewer issuance requirements than domestic markets; this does not make them outside every law. A **global** issue is sold simultaneously in a domestic market and the international Eurobond market.

Historically, **bearer** ownership relies on possession of the instrument. **Registered** securities identify holders in records, with security details such as serial identifiers. This distinction describes ownership form, not permission to ignore modern registration, tax or legal rules.

**Sukuk** arrange asset or business-related claims in structures designed to follow Islamic finance principles, such as lease rental or permitted profit receipts. Their cash flows and legal ownership depend on the arrangement; do not simply relabel conventional interest as rent without reading the structure.

Less developed or frontier markets may rely more on bank intermediation and local government debt. Developed markets typically support wider issuer and investor participation and more liquid international issuance. When comparing issues, currency interest rates, issuer credit risk and actual contractual terms matter more directly to yields than a listing venue alone.

### Exhibit 4 — Market labels and tax questions

| Topic | Correct question to ask | Avoid assuming |
|---|---|---|
| Domestic | Is the issuer raising debt in its home market? | Every tradable bond is foreign |
| Foreign | Is a nonresident issuer using the host domestic market? | Foreign issuer automatically means Eurobond |
| Eurobond | Is this an international cross-border market issue? | Euro denomination or absence of all law |
| Global | Are domestic and Eurobond markets accessed simultaneously? | Merely trading later in two venues is sufficient |
| Interest tax | Is coupon income taxable or exempt under the stated rule? | Every issuer and investor face identical rates |
| Gains and discount | What category and recognition timing apply? | No cash coupon means no taxable accrual |
| Premium | Does the regime permit amortization deductions? | Universal deductibility |

## 6. Separate pretax cash from tax timing

Interest is commonly treated as ordinary income, but exemptions, investor status and jurisdiction can change treatment. A realized capital gain may face a different rate or holding-period rule. Withholding affects cash paid to an investor and must be interpreted under the relevant gross/net terms; a payment described as free of withholding is not automatically free of every investor tax.

Original issue discount is the difference between issue price and redemption principal. Some regimes tax accrued discount each year, creating tax obligations before maturity cash arrives; others recognize it later. Purchase premiums may be amortizable for tax purposes under specified rules. Always use the stated regime rather than importing a rule from another country.

### Worked example 10 — Hypothetical taxes and original issue discount

Assume annual coupon interest 60 is taxed at 25%, and a separately realized capital gain 100 at 10%. Interest tax is **15**, leaving **45** after-tax coupon; gain tax is **10**. Total tax is **25**. Separately, a zero-coupon issue costs 9,400 and redeems at 10,000, so total original issue discount is **600**. If the hypothetical rule taxes annual accrued discount, an investor may owe tax before receiving redemption cash; 600 is the total discount, not an automatically equal annual accrual.

## Common mistakes

- Using the original balance for every amortizing interest payment, or forgetting the balloon.
- Mixing annual and periodic rates, treating 150 bp as 150%, or inserting an unstated FRN floor.
- Treating coupon deferral as PIK, sustainability targets as green use of proceeds, or a principal floor as a coupon floor.
- Giving a call to the holder, a put to the issuer, or describing conversion value as the full bond price.
- Using falling stock prices as a substitute for a CoCo capital trigger.
- Requiring Eurobonds to use euros or describing cross-border markets as exempt from all law.
- Applying tax rates or discount recognition timing that the question never states.

## Exam tips

First sketch payment dates. Label interest, scheduled principal and final balloon separately. Write rates in decimal form and match periods. For a contingency, name the decision holder or automatic trigger before considering the price/yield implication. For tax and market labels, identify the issuer, jurisdiction, currency and explicit rules. Retain full calculation precision and round only the final requested amount.

## Quick revision sheet

Bullet: principal at maturity. Full amortization: principal exhausted through payments. Partial amortization: regular payments plus balloon. FRN: reference plus contract spread. PIK: interest becomes principal. Capital indexation: adjust principal before coupon. Zero: no interim coupon. Deferred: later coupons under stated terms. Call: issuer. Put: holder. Conversion ratio: par/conversion price. Conversion value: ratio × share price. Warrant: separate equity purchase right. CoCo: contractual trigger. Eurobond: international issue, any currency. Global: simultaneous domestic and international issue. Tax: separate income category, rate and timing.

## 30-second summary

Trace the promised cash, then identify rights that can change it. Early principal returns reduce exposure but increase reinvestment needs. Floating and indexed cash require correct units and contractual assumptions. Calls help issuers; puts and elective conversion give holders rights. Automatic CoCo triggers differ from ordinary holder choices. Issuance labels describe market relationships, while taxation depends on the stated regime and can precede cash receipt.
