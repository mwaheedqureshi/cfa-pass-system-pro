# Discounted Cash Flow (DCF) and Growth Models

Official 2027 Equity LM6 (PDF pp. 155-217; printed pp. 145-207) explains how analysts select a cash flow metric and discount rate, forecast constant or multistage cash flow growth, recognize the shortcomings of growth-based present value models, and value non-callable, non-convertible preferred stock.

## Learning outcomes
1. contrast the inputs used in dividend discount, free cash flow to equity (FCFE), free cash flow to the firm (FCFF), and residual income models, and explain the process for using present value models to value equity.
2. calculate and interpret the intrinsic value of an equity security based on present value models that assume constant cash flow growth or multistage cash flow growth.
3. explain the shortcomings of constant and multistage cash flow growth assumptions in present value models.
4. calculate the intrinsic value of a non-callable, non-convertible preferred stock and describe how contingency features affect intrinsic value.

## 1. Present value model inputs and the valuation process

A present value valuation discounts a chosen cash flow metric to today at an appropriate required rate of return. Four metrics recur across present value models: dividends (cash actually distributed, the narrowest and most observable measure, appropriate for mature firms with a large, stable payout), free cash flow to equity or FCFE (dividends plus buybacks, issuances, and cash-balance changes, so it can be negative unlike dividends), free cash flow to the firm or FCFF (FCFE extended to include cash flows to debtholders, discounted at the weighted average cost of capital rather than the cost of equity, and useful when leverage is high or changing), and residual income (net income less a charge for the opportunity cost of equity capital; not a cash flow metric, but useful for firms with negative free cash flow because it relies on book value rather than distributions).

EBITDA is sometimes used as a rough cash flow proxy because it is available even for firms with net losses but positive operating income, and it strips out the effects of leverage, taxes, and depreciation policy that can distort comparisons. However, EBITDA is not a GAAP or IFRS earnings measure, ignores capital expenditures and working-capital investment entirely, and any discount rate applied to it must be stated before taxes.

### Exhibit 1 - present value cash flow metrics compared
| Metric | Reflects | Distinguishing feature |
|---|---|---|
| Dividends | Cash distributed to shareholders only | Easiest to observe; value cannot be negative |
| FCFE | All cash available to shareholders | Can be negative; sensitive to changes in debt |
| FCFF | Cash available to all capital providers | Most comprehensive; invariant to changes in debt |
| EBITDA | Operating cash generation before capex, working capital, and taxes | Not a standardized earnings measure |
| Residual income | Net income less an equity capital charge | Not a cash flow metric; useful when free cash flow is negative |

### Worked example 1 - EBITDA versus FCFF
A firm reports net income of 4,800,000, interest expense of 840,000, depreciation of 700,000, and a 20% tax rate. EBITDA is pretax income plus interest plus depreciation: 4,800,000 / (1 - 0.20) + 840,000 + 700,000 = 6,000,000 + 840,000 + 700,000 = 7,540,000. If capital expenditures then rise, EBITDA is unaffected, but FCFF - which nets out capital expenditures - falls by the same amount, showing that EBITDA alone omits investment activity.

### Worked example 2 - residual income per share
A firm has earnings per share of 4.80, a beginning book value of equity per share of 14.00, and a required return on equity of 8.5%. Residual income per share is 4.80 - 0.085(14.00) = 4.80 - 1.19 = 3.61.

The five-step present value process is: (1) select a cash flow metric, (2) forecast it over an appropriate horizon using a constant, multistage, or (in a later module) detailed forecast, (3) select a discount rate consistent with the metric - the required return on equity for dividends, FCFE, and residual income, or the weighted average cost of capital for FCFF, (4) establish a terminal value for cash flows beyond the forecast horizon, and (5) compare the resulting point estimate or range to the security's recent trading range.

### Exhibit 2 - the five-step valuation process
| Step | Task |
|---|---|
| 1 | Choose a cash flow metric (dividends, FCFE, FCFF, EBITDA, or residual income) |
| 2 | Forecast the metric (constant growth, multistage growth, or detailed forecast) |
| 3 | Select a discount rate (required return on equity, or WACC for FCFF) |
| 4 | Establish a terminal value for cash flows beyond the forecast horizon |
| 5 | Compare the resulting intrinsic value estimate or range to the trading range |

## 2. Constant and multistage growth models

When a mature firm's cash flow is expected to grow at a single constant rate indefinitely, intrinsic value collapses to a perpetuity: the next period's expected cash flow divided by the spread between the required rate of return and the growth rate. Because the same expression drives value to infinity or below zero as the growth rate approaches or exceeds the discount rate, the assumed growth rate must remain below the required return and, over the long run, should not exceed the growth rate of the overall economy.

### Worked example 3 - constant growth valuation
A firm's next-period FCFE is expected to be 4.2 million, its long-run growth rate is 4.3%, and its required return on equity is 8.5%. Intrinsic equity value is 4.2 / (0.085 - 0.043) = 100.0 million. With 1.5 million shares outstanding, intrinsic value per share is 100.0 million / 1.5 million = 66.67.

Reversing the constant growth model and substituting the current market price for intrinsic value lets an analyst solve for the growth rate the market is implicitly pricing in - the implied growth rate.

### Worked example 4 - implied growth rate
A firm's expected next-period FCFE per share is 8.40, its required return on equity is 8.5%, and its shares trade at 200. The implied growth rate is 0.085 - 8.40/200 = 0.085 - 0.042 = 4.3%.

Most firms do not grow at one constant rate forever. A two-stage (multistage) model assumes an initial finite period of higher or lower short-term growth followed by an indefinite period of stable long-term growth; the terminal value at the end of the short-term stage is itself a constant growth perpetuity, which must then be discounted back to today alongside the interim cash flows.

### Exhibit 3 - two-stage growth structure
| Stage | Growth rate | Duration |
|---|---|---|
| Short-term | g(s), possibly above or below trend | n periods (finite) |
| Long-term (terminal) | g(l), stable | Indefinite, valued as a perpetuity at the end of stage one |

### Worked example 5 - two-stage growth valuation
A firm's most recent FCFE is 3,500,000, expected to grow 12% annually for three years and then 4% annually thereafter, with a required return on equity of 8.5% and 1,500,000 shares outstanding. Years 1-3 FCFE are 3,920,000, 4,390,400, and 4,917,248; Year 4 FCFE is 3,500,000(1.12)^3(1.04) = 5,113,938. Terminal value at the end of Year 3 is 5,113,938 / (0.085 - 0.04) = 113,643,067, with present value 113,643,067 / 1.085^3 = 88,972,078. Adding the discounted Years 1-3 FCFE (3,612,900 + 3,729,448 + 3,849,753) to the discounted terminal value gives an intrinsic equity value of 100,164,179, or 100,164,179 / 1,500,000 = 66.78 per share.

Because dividends, FCFE, and FCFF are calculated from different inputs, an analyst can also estimate a firm's sustainable growth rate (SGR) from fundamentals rather than from history alone: the product of the retention rate (the share of the relevant cash flow measure reinvested rather than distributed) and the corresponding measure of return on capital.

### Exhibit 4 - sustainable growth rate variants
| Basis | Retention term | Return term |
|---|---|---|
| Dividends | 1 - (dividends / net income) | Return on equity |
| FCFE | 1 - (FCFE / net income) | Return on equity |
| FCFF | 1 - (FCFF / NOPAT) | Return on capital (NOPAT / book value of total capital) |

### Worked example 6 - sustainable growth rate by metric
A firm has net income of 4,800,000, dividends of 2,000,000, FCFE of 3,120,000, FCFF of 2,672,000, NOPAT of 5,472,000, book value of equity of 14,000,000, and book value of debt of 9,333,000. Dividend-based SGR is (1 - 2,000,000/4,800,000) x (4,800,000/14,000,000) = (1 - 0.4167)(0.343) = 20.0%. FCFE-based SGR is (1 - 3,120,000/4,800,000)(0.343) = (1 - 0.65)(0.343) = 12.0%. FCFF-based SGR is (1 - 2,672,000/5,472,000) x (5,472,000/(14,000,000+9,333,000)) = (1 - 0.488)(0.235) = 12.0%. The three metrics need not agree because each retention ratio differs even though underlying profitability is the same.

The discount rate must match the cash flow metric. Cash flows available only to shareholders are discounted at the required return on equity; the weighted average cost of capital blends the after-tax cost of debt and the cost of equity by market-value weight, and because debt is contractually less risky than equity, WACC is always less than or equal to the required return on equity. When FCFF is used, the resulting figure is an enterprise value; the market value of debt must be subtracted to isolate the intrinsic value of equity.

### Worked example 7 - WACC and the FCFF-to-equity bridge
A firm's market value of equity is four times its market value of debt (80% equity, 20% debt), its cost of debt is 6%, its tax rate is 20%, and its required return on equity is 12%. WACC is 0.20(0.06)(1 - 0.20) + 0.80(0.12) = 0.0096 + 0.096 = 10.56%. If the firm's base-year FCFF is 40.8 and its FCFF growth rate is 2.40%, enterprise value is 40.8(1.024) / (0.1056 - 0.024) = 41.779 / 0.0816 = 512.0. Subtracting the market value of debt of 104.0 gives an intrinsic equity value of 512.0 - 104.0 = 408.0, matching the value obtained directly from a consistently specified FCFE model.

Terminal growth rates are usually bounded between the expected inflation rate and the nominal growth rate of the economy; a negative stable growth rate is a legitimate way to model a firm expected to face a slow decline, not evidence of a modeling error.

## 3. Shortcomings of growth-based present value models

A single cash flow metric can bias results: a firm that shifts distributions from dividends toward buybacks will look understated under a dividend-only model even though FCFE captures the buybacks. Because the retention and payout choices behind dividends, FCFE, and FCFF can diverge, valuations using different metrics for the same firm can disagree materially, and the reasons for the gap - a changing payout ratio, a changing share count, or a changing debt level - are themselves useful diagnostic information.

Both FCFE and FCFF face base-year effects (an unusually high or low starting year distorts a compound growth rate) and require assumptions about margins, capital expenditures, and working-capital investment that are genuinely difficult to specify with confidence. Constant and multistage growth models implicitly assume a firm remains a going concern over the forecast horizon; they understate risk for a firm facing a material, sudden probability of financial distress unless that risk is modeled explicitly, for example by probability-weighting a going-concern value estimate against a liquidation outcome. Firms undergoing transformational change in leverage, business mix, or profitability are also poorly captured by a single growth-rate assumption layered on a historical base year.

### Exhibit 5 - where growth-based present value models struggle
| Limitation | Consequence |
|---|---|
| Single cash flow metric | May omit or misweight a genuine source of shareholder return |
| Base-year effect | An unusual starting year distorts a compound growth estimate |
| Going-concern assumption | Understates risk for firms with a material chance of financial distress |
| Transformational change | Static growth assumptions miss structural shifts in leverage or business mix |
| Changing macro conditions | Discount-rate inputs move with interest rates independent of company fundamentals |

### Worked example 8 - probability-weighted going-concern value
A firm's constant-growth FCFE value under a going-concern assumption is 2.81 billion, but there is a 1/3 probability of liquidation with a total loss to shareholders and a 2/3 probability of survival. The probability-weighted intrinsic value is (2/3)(2.81 billion) + (1/3)(0) = 1.87 billion, materially below the going-concern-only estimate.

Discount-rate inputs also change with macroeconomic conditions independent of the firm itself: a rise in the benchmark risk-free rate raises both the cost of debt and the cost of equity, raising WACC and lowering intrinsic value, all else equal. Because the appropriate rate can vary with the maturity of the cash flows being valued, analysts typically match the term of the benchmark rate to the forecast horizon and favor long-term averages over current short-term rates, which may not persist. For all of these reasons, present value models are most reliable for stable, mature, dividend-paying firms and least reliable for non-dividend-paying, negative-cash-flow, or early- or late-life-cycle firms - which is why analysts typically apply more than one valuation model or approach rather than relying on a single point estimate.

## 4. Preferred stock valuation

Non-callable, non-convertible preferred stock pays a fixed dividend and, unlike common equity, has no expected growth in that dividend. A finite-maturity issue is valued like a coupon bond: the fixed dividend discounted for each period the shares remain outstanding, plus the par value discounted back from maturity, both at the required return on preferred equity. A perpetual issue with no maturity date simplifies to the fixed dividend divided by the required return on preferred equity - a zero-growth version of the constant growth model.

### Worked example 9 - finite-maturity and perpetual preferred value
Two non-callable, non-convertible preferred issues each pay a 7.75% dividend on 1,000 par value, and the required return on preferred equity for both is 8%. Millstone matures in three years: its value is 77.50/1.08 + 77.50/1.08^2 + (77.50 + 1,000)/1.08^3 = 993.56. Millennial is perpetual: its value is 77.50 / 0.08 = 968.75. The finite-maturity issue is worth 993.56 - 968.75 = 24.81 more, reflecting the present value of the par-value repayment the perpetual issue never receives.

### Worked example 10 - implied required return on preferred
A perpetual preferred share with a 1,000 par value and an 8% dividend (80 per share) trades at 1,020. The market-implied required return is 80 / 1,020 = 7.84%, below the stated dividend rate because the share trades above par.

Contingency features shift value between issuer and investor. A callable feature gives the issuer the right to redeem shares, which it will exercise when doing so favors the issuer; investors demand a higher dividend to compensate, so callable preferred shares are worth less than otherwise-identical non-callable shares. A putable feature gives the investor the right to sell shares back to the issuer, so investors accept a lower dividend for that protection. A convertible feature lets the holder exchange preferred shares for common shares at a fixed ratio, combining a debt-like priority claim with equity-like upside, and likewise commands a lower dividend than an otherwise-identical non-convertible issue.

### Exhibit 6 - contingency features and expected dividend rate
| Feature | Benefits | Expected dividend versus non-callable, non-convertible |
|---|---|---|
| Callable | Issuer | Higher |
| Putable | Investor | Lower |
| Convertible | Investor | Lower |

Because preferred shares carry a priority claim over common shares on both dividends and liquidation proceeds, they carry less risk - and therefore a lower required rate of return - than common equity from the same issuer. Preferred valuation otherwise resembles the dividend discount model, but with a fixed (not growing) dividend, a lower discount rate, and - for finite-maturity issues - a par value repayment in place of an estimated terminal value.

## Summary

LM6 builds the discounted cash flow toolkit: choosing a cash flow metric consistent with its discount rate, forecasting that metric under constant or multistage growth, and recognizing where those growth assumptions break down for firms that are not stable and mature. It closes with preferred stock, whose fixed, non-growing dividend makes it a special zero-growth case of the same present value framework, adjusted for contingency features that shift value between issuer and investor.
