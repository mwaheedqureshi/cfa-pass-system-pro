# Relative Value Equity Valuation Approaches

Official 2027 Equity LM7 (PDF pp. 219-280; printed pp. 209-270) explains the process for valuing equity using multiples, how to calculate and interpret price and enterprise value multiples, how to build a defensible peer group, and how past, current, and projected multiples are used to estimate equity value.

## Learning outcomes
1. explain the process for using multiples to value equity based on the method of comparables and the method of forecasted fundamentals.
2. calculate and interpret price and enterprise value multiples, and describe their appropriate uses.
3. determine a potential peer group for multiples-based equity valuation based on a company's industry classification or specific drivers of expected return.
4. describe the use of multiples based on past, current, and projected future values in estimating equity value.

## 1. The relative valuation process

Relative valuation compares a firm's multiple to those of similar companies under the assumption that similar assets should trade at similar prices. A well-organized process has five steps: choose a peer group, select an appropriate multiple, calculate and compare the multiple, conclude whether the firm is overvalued, undervalued, or fairly valued, and use the result to substantiate a present value estimate or a standalone relative-value conclusion.

A multiple's numerator measures market value (price or enterprise value) and its denominator measures a fundamental (earnings, cash flow, book value, or revenue); the two must be consistently claimant-matched - an equity numerator (price) needs an equity-only denominator (earnings, FCFE, book value of equity), while an enterprise-value numerator needs a denominator available to all capital providers (EBITDA, EBIT, FCFF, sales).

### Exhibit 1 - matching claimants in a multiple
| Numerator | Appropriate denominators |
|---|---|
| Price / market capitalization (equity claim) | Dividends, earnings, FCFE, book value of equity |
| Enterprise value (all capital providers) | Revenue, EBIT, EBITDA, FCFF, book value of total capital |

There are two complementary approaches to estimating a justified (fair-value) multiple. The method of comparables sets the justified multiple equal to a central-tendency measure - usually the median, since a positively skewed distribution pulls the mean above a more representative value - of the peer group's own multiples. The method of forecasted fundamentals instead derives the justified multiple algebraically from a present value model, expressing it as a function of a firm's own growth, profitability, payout, and risk.

### Worked example 1 - justified P/B from the method of forecasted fundamentals
Starting from the constant growth dividend model P = Div/(re - g) and dividing both sides by book value of equity, dividends can be restated as EPS times the payout ratio, and EPS divided by book value equals ROE. Substituting and simplifying with the sustainable growth identity g = (1 - payout ratio) x ROE gives the justified P/B: P/B = (ROE - g) / (re - g). A firm with ROE of 20%, a 5% growth rate, and a 10% cost of equity has a justified P/B of (0.20 - 0.05) / (0.10 - 0.05) = 3.0. If the firm trades at a price of 42 and book value per share of 16 (an actual P/B of 2.625), it appears undervalued relative to its justified multiple.

Because no two firms are truly identical, analysts adjust for fundamental differences rather than comparing raw multiples directly. The PEG ratio divides a P/E multiple by the expected earnings growth rate, standardizing P/E for growth differences across peers; a higher PEG suggests a richer valuation once growth is taken into account. A regression approach extends this idea to more than one driver at once, estimating a multiple as a linear function of several fundamentals (such as ROE, growth, and cost of equity) across a peer set - a firm's predicted multiple above its actual multiple suggests undervaluation, and vice versa.

### Exhibit 2 - two adjustment approaches for peer differences
| Approach | Mechanism | Use |
|---|---|---|
| PEG ratio | Divides P/E by expected growth rate | Simple, single-variable adjustment for growth |
| Cross-sectional regression | Fits a multiple to several fundamentals across peers | Controls for more than one driver at once; the residual signals mispricing |

### Worked example 2 - PEG ratio interpretation
Two firms both trade at a P/E of 30. Firm A has expected EPS growth of 10% (PEG = 3.0); Firm B has expected EPS growth of 20% (PEG = 1.5). Despite an identical P/E, Firm B looks cheaper once its faster expected growth is taken into account.

Once a justified multiple is estimated, it can be applied directly (multiplying a current fundamental by the multiple to infer a current price) or indirectly, as an input to a present value model's terminal value (multiplying a forecast future fundamental by a peer multiple to estimate the value at the end of the forecast horizon).

### Worked example 3 - relative valuation as a terminal value
An analyst forecasts a firm's net income and FCFE for five years and wants to value it using a present value approach with a relative-value terminal value. Year 5 FCFE is 920 and Year 1-5 FCFE values (580, 661, 745, 830, 920) discounted at a 10% cost of equity have a present value of 2,771. Year 5 net income of 1,080 multiplied by a peer median trailing P/E of 16.0 gives a terminal value of 17,280, with present value 17,280 / 1.10^5 = 10,730. The estimated market capitalization is 2,771 + 10,730 = 13,501.

## 2. Calculating and interpreting price and enterprise value multiples

Enterprise value (EV) is the market value of debt plus equity plus preferred shares, minus cash and short-term investments; book values of debt and preferred shares are commonly used as a practical proxy for market value.

Earnings-based multiples: the price-to-earnings ratio (P/E) divides price by earnings per share, using either trailing (last four quarters) or forward (next-period consensus) EPS. A firm with no growth opportunities would pay out 100% of earnings, so its price equals EPS/re; a growing firm's price can be decomposed as EPS/re plus the present value of growth opportunities (PVGO) - the portion of price attributable to expected future investment rather than existing earnings power. Dividing by price and rearranging gives the PVGO ratio, which uses only the forward earnings yield and the cost of equity.

### Worked example 4 - present value of growth opportunities
A firm priced at 50.00 has a cost of equity of 10% and a forward EPS estimate of 3.00. Its earnings yield is 3.00/50.00 = 6%, and PVGO/P = 1 - (3.00/50.00)/0.10 = 1 - 0.60 = 40%, so 20.00 of the 50.00 price reflects the present value of growth opportunities and 30.00 reflects existing forward earnings power (3.00/0.10).

Applying the same fundamentals-based derivation used for P/B, the constant growth dividend model produces a justified trailing P/E equal to the payout ratio times (1 + g), divided by the spread between the cost of equity and the growth rate. P/E rises with the growth rate and payout ratio and falls as the cost of equity rises.

### Worked example 5 - justified P/E sensitivity
A firm has an 80% payout ratio. At a 3% growth rate and an 8% cost of equity, its justified trailing P/E is 0.80(1.03)/(0.08-0.03) = 16.48. Raising the cost of equity to 12% (growth unchanged) lowers the justified P/E to 0.80(1.03)/(0.12-0.03) = 9.16. Raising growth to 5% instead (cost of equity back to 8%) raises the justified P/E to 0.80(1.05)/(0.08-0.05) = 28.00.

P/E is undefined or misleading when earnings are negative, near zero, or distorted by non-recurring items; analysts often substitute normalized EPS (a full-cycle historical average, or average ROE times current book value per share) for cyclical firms.

Revenue-based multiples avoid the negative-denominator problem and are common for early-stage or cyclical firms, but price-to-sales mismatches an equity numerator against a denominator (sales) available to all capital providers. Dividing the constant growth model by sales, and noting that dividends/sales equals net profit margin times payout ratio, gives the justified P/S: net profit margin times payout ratio times (1 + g), divided by the spread between the cost of equity and growth.

### Worked example 6 - justified P/S and its link to P/E
A firm has an 80% payout ratio, 3% growth, an 8% cost of equity, and a 15% net profit margin. Its justified P/S is 0.15(0.80)(1.03)/(0.08-0.03) = 2.47. Because P/S equals P/E times net profit margin, dividing 2.47 by 15% recovers the same 16.48 justified P/E found in Worked example 5.

Operating-income-based multiples pair enterprise value with EBIT or EBITDA, avoiding the equity/all-capital-providers mismatch. Substituting a fundamentals-based expression for FCFF into the constant growth enterprise value model and dividing by EBITDA yields a justified EV/EBITDA multiple with four components: an after-tax base term, a depreciation tax-shield add-back, and subtractions for capital expenditures and working-capital investment, each divided by the spread between WACC and growth.

### Worked example 7 - justified EV/EBITDA
A firm has EBITDA of 300, depreciation of 150, capital expenditures of 190, zero net working-capital investment, a 30% tax rate, a 7.1% WACC, and 2.0% long-run growth. The justified multiple is (1-0.30)/(0.071-0.02) + [150(0.30)/300]/(0.071-0.02) - [190/300]/(0.071-0.02) = 13.73 + 2.94 - 12.42 = 4.25.

### Exhibit 3 - drivers of the justified EV/EBITDA multiple
| Driver | Effect on the multiple |
|---|---|
| WACC | Negative - a higher discount rate lowers the multiple |
| Growth rate | Positive - faster growth raises the multiple |
| Capital expenditures | Negative - higher reinvestment lowers the multiple |
| Depreciation (tax shield) | Positive - a larger non-cash tax shield raises the multiple |
| Tax rate | Ambiguous - reduces the after-tax base term but also the depreciation tax shield |

Balance-sheet-based multiples compare market value to book value. Price-to-book (P/B) is most meaningful for firms with comparable leverage and asset composition (banks are a common application). When leverage differs materially, or book value of equity is negative, analysts compare firm value (or enterprise value) to book value of total capital instead - the value-to-book (or EV-to-book) ratio. Its fundamentals-based justified form restates enterprise value using return on capital (after-tax EBIT divided by book value of capital) and a reinvestment rate: justified value-to-book equals return on capital times (1 minus the reinvestment rate), divided by the spread between WACC and growth.

### Worked example 8 - value-to-book ratio and its justified form
A firm has EBIT of 150 (EBITDA of 300 less depreciation of 150), a 30% tax rate, capital expenditures of 190, book value of capital of 1,300 (400 debt plus 900 equity), an 7.5% WACC, and 3% growth. Return on capital is 150(1-0.30)/1,300 = 8.08%. Reinvestment rate is (190-150)/105 = 38.1% (after-tax EBIT of 105). Justified value-to-book is 0.0808(1-0.381)/(0.075-0.03) = 1.11.

Cash-flow-based multiples include the dividend yield (dividends per share divided by price, the inverse of the price-to-dividend multiple) and price- or value-to-free-cash-flow measures. Restating the constant growth model in terms of trailing dividends shows that the justified trailing dividend yield equals the spread between the cost of equity and the growth rate, divided by (1 + g) - dividend yields are higher for higher-cost-of-equity firms and lower for faster-growing firms.

### Worked example 9 - justified dividend yield
A firm has an 80% payout ratio, 3% growth, and an 8% cost of equity (the same firm as Worked example 5). Its justified trailing dividend yield is (0.08 - 0.03)/1.03 = 4.85%, consistent with a payout ratio of 80% divided by the justified P/E of 16.48.

Industry-specific measures (such as enterprise value per unit of oil reserves or daily production) link value directly to sector-specific drivers when standardized financial-statement multiples are less informative, but they sacrifice comparability across industries and are harder to connect back to fundamentals.

## 3. Building a peer group

The choice of peer group is often the most consequential and challenging decision in relative valuation. Industry-based peer groups - firms with the same principal business activity - are the most common starting point, since same-industry firms typically face similar competitive forces, suppliers, and customers. Analysts commonly refine an initial industry-based list further: excluding firms below a size threshold, excluding outliers whose multiples are distorted by non-recurring items, and considering geographic or life-cycle differences that limit comparability.

### Exhibit 4 - challenges in building an industry-based peer group
| Challenge | Consequence |
|---|---|
| Concentrated industry (few competitors) | Limited candidates; present value methods may be preferred |
| Firms at different life-cycle stages | Fundamental characteristics diverge even within the same industry |
| Different jurisdictions | Regulatory and tax differences distort comparability |
| Multi-industry (diversified) firms | No single industry peer group fits; a weighted blend across segments is needed |

### Worked example 10 - weighting a peer multiple across segments
A pharmaceutical firm generates 35% of sales from patented drugs (peer median EV/EBITDA of 18.3) and 65% from generic ingredients (peer median EV/EBITDA of 10.5). A revenue-weighted peer multiple for the firm is 0.65(10.5) + 0.35(18.3) = 13.2.

Factor-based peer groups instead group firms by statistical characteristics linked to risk and return - most commonly beta, the systematic-risk sensitivity from the capital asset pricing model introduced in Quantitative Methods. A factor-based peer group can compare firms across industries that nonetheless share similar risk and expected-return characteristics, which can be an advantage when a suitable industry-based peer group is not available, though a factor relationship estimated over one period is not guaranteed to hold over another.

## 4. Multiples based on past, current, and projected values

A multiple's usefulness depends on which period's fundamental appears in the denominator. Current multiples use the most recent reported period and are the most timely, but they are exposed to whatever non-recurring items, accounting choices, or cyclical position affected that single period - the same base-year problem present value models face. Analysts address this by also examining a company's own historical multiples over time (to spot deterioration or improvement) and by comparing those historical multiples to a peer group's own historical pattern over the same period, since a peer group itself may be systematically overvalued or undervalued relative to intrinsic value at any given time. Projected (forward) multiples use consensus or analyst-forecast fundamentals and are especially useful for firms with an expected earnings inflection, and for estimating a present value model's terminal value by applying a peer multiple to a forecast future fundamental rather than assuming a stable long-run growth rate.

### Worked example 11 - terminal value using a multiple instead of a growth assumption
A firm's most recent FCFE is 3,120,000, expected to grow 12% annually for three years, with a 10% required return on equity. Rather than assuming stable long-run growth for the terminal value, an analyst applies a peer P/FCFE multiple of 15 to Year 3 FCFE. Year 3 FCFE is 3,120,000(1.12)^3 = 4,383,375, giving a terminal value of 4,383,375(15) = 65,750,625, with present value 65,750,625/1.10^3 = 49,399,422. Adding the present value of Years 1-3 FCFE of 9,704,508 gives a total intrinsic value of approximately 59,103,930, or CHF59.1 million - a materially different estimate from a stable-growth terminal value, illustrating how sensitive present value estimates are to the terminal-value method chosen.

## Summary

LM7 extends the present value toolkit with relative valuation: multiples must match claimants between numerator and denominator, a justified multiple can come from peer comparables or from the same fundamentals that drive present value models, and every multiple-based conclusion depends on a defensible peer group and a clear choice of past, current, or projected fundamentals. The exam risk is mostly about correctly deriving and applying each justified-multiple formula and reasoning through which multiple, peer group, and time period fit a given company's circumstances.
