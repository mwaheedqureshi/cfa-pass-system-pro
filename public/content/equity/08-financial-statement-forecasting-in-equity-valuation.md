# Financial Statement Forecasting in Equity Valuation

Official 2027 Equity LM8 (PDF pp. 281-345; printed pp. 271-335) explains disaggregated valuation models built from forecasted financial statements, how model construction should adapt to a company's life-cycle stage and ownership characteristics, and how to estimate and interpret intrinsic value from a financial statement forecast.

## Learning outcomes
1. explain the rationale, construction, and uses of financial statement forecast models in equity valuation.
2. evaluate the construction of an equity valuation model based on characteristics of the subject company.
3. estimate and interpret the value of an equity security based on the outputs of a financial statement forecast model.

## 1. Financial statement forecast models

Present value models discussed earlier assume an aggregate cash flow metric grows at one or a few rates. A disaggregated model instead forecasts a full set of financial statements - revenue, expenses, assets, and financing - and derives cash flow as the combined result of those separate assumptions. This lets an analyst express a valuation narrative directly: expected changes in profit margins, asset efficiency, or capital structure, rather than a single blended growth number. Disaggregated models are most useful when a firm's cash flow components are expected to grow at genuinely different rates; if every component grew identically, a disaggregated model would collapse to the same result as a constant growth model.

### Exhibit 1 - four areas of disaggregated model focus
| Area | Determines |
|---|---|
| Revenue model | Top-line sales forecast |
| Expense model | Profit margins and NOPAT |
| Asset model | Net investment (working capital and long-term assets) |
| Financing model | Debt, equity, and cash needed to fund the plan |

The revenue and expense models combine to forecast net operating profit after tax (NOPAT); the asset model determines net investment. Together they produce forecasted free cash flow to the firm.

### Worked example 1 - disaggregated FCFF from NOPAT and net investment
A firm forecasts revenue of 200, COGS of 90, SG&A of 50, and D&A of 20, with a 25% tax rate. NOPAT is (200-90-50-20)(1-0.25) = 40(0.75) = 30. If working capital is expected to rise by 4 and net long-term assets by 6, net investment is 10, and forecasted FCFF is 30-10 = 20.

Building more line items produces a richer valuation narrative and more flexibility, but it also increases model noise, the potential for error, and the frequency with which the model must be updated as new information arrives - a genuine trade-off, not a free improvement.

Revenue can be forecast three ways: a historical approach (extrapolating past growth, most defensible for mature, stable firms), a bottom-up approach (building from operational units - store counts and same-store sales, or capacity and price per unit - then aggregating), and a top-down approach (starting from total market size and multiplying by an assumed market-share path). Expenses can be forecast from history, from itemizing economically significant cost drivers not visible in standardized financial statements (such as labor or fuel costs for an airline), or by directly assuming a target profit margin path. A regression of an expense line item's percentage change on revenue's percentage change is a common historical technique: the intercept approximates the fixed-cost component and the slope approximates the variable-cost sensitivity to revenue.

### Exhibit 2 - revenue and expense forecasting approaches
| Method | Basis | Best suited to |
|---|---|---|
| Historical | Past growth rates | Mature, stable firms with limited change expected |
| Bottom-up | Operational units (stores, capacity, subscribers) | Firms where a physical or unit driver is observable |
| Top-down | Total market size times market share | Firms with reliable industry-level forecasts |
| Regression on revenue | Intercept (fixed) plus slope (variable) sensitivity | Expense or asset line items with a genuine link to revenue |

### Worked example 2 - regression-based expense forecast
A regression of the percentage change in an expense line item on the percentage change in revenue gives an intercept of 1.0% and a slope of 0.80. If revenue is expected to grow 6%, the forecasted expense growth rate is 1.0% + 0.80(6%) = 5.8%.

Asset forecasts follow the same historical-regression or itemized logic as expenses, but timing is often looser (investment can precede the revenue it supports), so asset-versus-revenue regressions are typically noisier than expense-versus-revenue regressions. Only balance sheet items that are both operating in nature and involve a real cash flow should be forecast to grow with the business; non-operating assets (such as marketable securities held outside working capital) generally should not.

The financing model closes the loop: forecasted growth in operating assets, net of internally generated funds (non-debt liabilities and retained earnings), determines whether a firm needs external financing or generates a surplus.

### Worked example 3 - financing needs and FCFE
A firm's operating assets are expected to rise by 12, non-debt liabilities by 5, and retained earnings (net income of 8 less zero dividends) by 8. Financing needs are 12 - 5 - 8 = -1, a surplus rather than a need. If the entire surplus is added to cash, FCFE for the period equals 1 (the change in cash, with no dividends, repurchases, or issuance).

A positive financing need must be funded from cash, new debt, or new equity; because equity issuance is costly and can dilute existing shareholders, analysts typically assume cash and debt absorb financing needs first, checking that the resulting cash balance and debt ratio remain reasonable. A negative financing need (a surplus) can be added to cash or used to reduce debt or return capital to shareholders, and the choice matters: FCFE differs depending on which account absorbs the surplus, even though FCFF - which reflects only operating profitability and investment - is far less sensitive to that financing choice.

## 2. Adapting model construction to company characteristics

A single valuation template does not fit every company. The choice of cash flow numerator, discount-rate denominator, forecast horizon, and terminal value method should reflect a firm's life-cycle stage and its ownership structure.

### Exhibit 3 - valuation focus across the company life cycle
| Stage | Key metric | Value driver | Historical data |
|---|---|---|---|
| Start-up | Sales | Market potential | Little to none |
| Growth | Cash flow to fund growth | Sustainable growth and margins | Limited |
| Mature | Earnings and cash flow | Sustainable profits | Extensive |
| Decline | Cash flow to fund capital return | Long-run margins after decline | Extensive |

Start-up firms have little or no revenue, negative cash flow, and a high failure rate, so a near-term cash flow forecast is not useful; value instead comes almost entirely from a terminal estimate based on expected future revenue and a price-to-sales multiple, discounted at a required multiple of the original investment (ROI) rather than a period-by-period required return. Because a target ROI with no interim cash flows is equivalent to compounding at an annualized required return, ROI and IRR are directly related: a required ROI of the initial investment over n years implies an annualized IRR such that ROI equals one plus IRR raised to the n.

### Worked example 4 - start-up valuation from a target ROI
A start-up is expected to reach 500 million in revenue in six years; comparable firms at a later stage trade at a price-to-sales multiple of 4. A venture investor targets a 12-times return on investment over the six-year horizon. Intrinsic value today is (500 x 4) / 12 = 166.7 million. The implied annualized IRR is 12^(1/6) - 1 = 51.3%.

When a start-up raises new capital, the resulting valuation (post-money) equals the value before the raise (pre-money) plus the new equity invested; the new investor's fractional ownership equals the new equity divided by the post-money valuation.

### Worked example 5 - pre-money valuation and fractional ownership
A start-up is valued at 166.7 million after a new 40 million equity investment (post-money). Pre-money valuation is 166.7 - 40 = 126.7 million, and the new investor's fractional ownership is 40 / 166.7 = 24.0%.

Growth-phase firms have a proven product and observable financial statements, but the valuation logic still targets a future terminal value (typically an earnings multiple, since profitability becomes achievable) discounted at a target ROI, now informed by disaggregated income statement projections rather than sales alone. Mature firms are the implicit case behind the present value and relative value approaches introduced earlier: extensive history supports both constant-growth and multistage terminal value methods.

Firms in decline face a materially elevated risk of financial distress - the inability to meet obligations to creditors - which constant-growth or purely historical models do not capture well, since they implicitly assume the firm remains a going concern. A more robust approach explicitly weights a going-concern value and a distress (liquidation) value by their respective probabilities, the same probability-weighting technique used elsewhere to combine valuation scenarios.

### Worked example 6 - probability-weighted value under distress risk
A firm's going-concern value is estimated at 80 million. There is a 25% probability that the firm instead faces distress and is liquidated for proceeds with a present value of 8 million to equity holders. The probability-weighted intrinsic value is 0.75(80) + 0.25(8) = 62.0 million, well below the going-concern-only estimate.

Ownership structure also matters: valuations of widely held companies typically assume existing management continues operating the firm as-is, while a controlling, strategic, or activist investor's stated intentions - asset sales, restructuring, or a takeover - should be reflected as an explicit alternative scenario in the forecast once those intentions are public.

## 3. Estimating and interpreting value from a financial statement forecast

A disaggregated equity valuation follows six steps: gather historical financial statements, build an income statement forecast, build a balance sheet forecast, compute forecasted FCFF and FCFE from those two statements, estimate a terminal value, and discount the interim cash flows and terminal value to a present value.

### Exhibit 4 - the six-step disaggregated valuation process
| Step | Task |
|---|---|
| 1 | Gather historical financial statements |
| 2 | Construct an income statement forecast |
| 3 | Construct a balance sheet forecast |
| 4 | Compute forecasted FCFF and FCFE from the two forecasts |
| 5 | Estimate a terminal value |
| 6 | Discount interim cash flows and the terminal value to a present value |

Terminal value can be estimated the same two ways introduced in earlier modules: a constant-growth model using the forecast's own sustainable growth rate (derived from the final forecast year's reinvestment rate and return on capital), or a relative-value multiple applied to a forecast future fundamental. Once a terminal firm value is estimated, the same enterprise-value-to-equity bridge used with any FCFF-based valuation applies: discount the interim FCFF and the terminal value at WACC, then subtract the market value of debt to reach equity value.

### Worked example 7 - terminal value and equity value from a disaggregated forecast
A firm's Year 5 forecasted FCFF is 20.0 and Year 5 NOPAT is 26.0, with a forecast book value of total capital at the end of Year 4 of 210.0 and a WACC of 8.0%. The reinvestment rate is 1 - (20.0/26.0) = 23.1%, and the return on capital is 26.0/210.0 = 12.4%, giving a sustainable growth rate of 0.231 x 0.124 = 2.86%. Terminal firm value at the end of Year 5 is 20.0(1.0286)/(0.08-0.0286) = 20.57/0.0514 = 400.0. If interim FCFF for Years 1-5 are 5.0, 7.0, 9.0, 12.0, and 20.0 and the firm carries 60.0 of debt, the present value of interim FCFF discounted at 8% is 5.0/1.08 + 7.0/1.08^2 + 9.0/1.08^3 + 12.0/1.08^4 + 20.0/1.08^5 = 4.63 + 6.00 + 7.14 + 8.82 + 13.61 = 40.2, and the present value of the terminal value is 400.0/1.08^5 = 272.2. Enterprise value is 40.2 + 272.2 = 312.4, and equity value is 312.4 - 60.0 = 252.4.

Because a forecast is a narrative built from assumptions, not a certainty, analysts typically build more than one scenario - at minimum an optimistic and a pessimistic case alongside the base case - and assign subjective probabilities that reflect their conviction in each. The resulting probability-weighted equity value can then be compared to the current market price to draw a valuation conclusion; the width of the range across scenarios itself communicates how sensitive the valuation is to the underlying assumptions.

### Worked example 8 - probability-weighted equity value across scenarios
An analyst assigns a 60% probability to a base-case equity value of 252.4, 15% to an optimistic case of 340.0, 15% to a stable case of 150.0, and 10% to a downside case in which equity value is effectively zero. The probability-weighted intrinsic value is 0.60(252.4) + 0.15(340.0) + 0.15(150.0) + 0.10(0) = 151.4 + 51.0 + 22.5 + 0 = 224.9, which can then be compared directly to the stock's current trading price.

## Summary

LM8 replaces a single aggregate growth assumption with a full financial statement forecast, letting an analyst express distinct views on revenue, margins, investment, and financing. Model construction should adapt to a company's life-cycle stage - start-up and growth firms are valued primarily through a terminal multiple discounted at a target return, while mature and declining firms draw on the present value and probability-weighting techniques introduced earlier. The exam risk is mostly about correctly sequencing the six-step valuation process and reusing the right formula - NOPAT, financing needs, sustainable growth, the FCFF-to-equity bridge, or probability weighting - at the right step.
