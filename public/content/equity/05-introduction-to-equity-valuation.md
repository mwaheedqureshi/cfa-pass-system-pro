# Introduction to Equity Valuation

Official 2027 Equity LM5 (PDF pp. 115-154; printed pp. 105-144) explains how market price differs from intrinsic value, how book value, market capitalization, and enterprise value serve as observable value indicators, and how present-value, asset-based, and relative valuation models compare.

## Learning outcomes
1. contrast price and value for an equity security.
2. contrast the use of book value of equity, market capitalization, and enterprise value as indicators of intrinsic value.
3. describe major categories of equity valuation models and explain their advantages and disadvantages.

## 1. Price, value, and investor perceived value

A share's market price is observed and reflects the collective, differing expectations of market participants. Intrinsic value is unobserved and unobservable; an analyst estimates it as the present value of a share's expected future cash flows at an appropriate discount rate. Each investor forms a perceived value that may diverge from both price and any other investor's estimate. Investors use three broad approaches to form perceived value: naive or story-based valuation (a narrative not grounded in deep analysis, common in meme stocks and market bubbles), relative valuation (comparing observed multiples to a peer group), and absolute or fundamental valuation (discounting expected cash flows).

### Exhibit 1 - approaches to perceived value
| Approach | Basis | Example |
|---|---|---|
| Naive/story-based | Narrative, not linked to deep analysis | Meme-stock or cult-company buying |
| Relative | Multiples compared to a peer group | P/E or P/B versus peers |
| Absolute/fundamental | Discounted expected cash flows | Present value of dividends plus terminal price |

### Worked example 1 - generalized intrinsic value
An analyst expects a one-year cash flow of 3.00 and a terminal price of 58.00, discounted at 11%. Intrinsic value is (3.00 + 58.00) / 1.11 = 54.95.

When price is below intrinsic value, the share is undervalued; when price exceeds intrinsic value, the share is overvalued; when the two are close, the share is fairly valued. Investors respond by increasing exposure to undervalued shares and decreasing exposure to (or shorting) overvalued shares. Issuers view undervaluation as a repurchase opportunity and overvaluation as an opportunity to issue new shares.

### Exhibit 2 - investor and issuer signals
| Situation | Investor action | Issuer action |
|---|---|---|
| Undervalued (value > price) | Buy or increase exposure | Repurchase shares |
| Overvalued (price > value) | Sell or decrease exposure | Issue new shares |

### Worked example 2 - convergence return
An investor buys a non-dividend-paying stock at 21.65 believing intrinsic value is 26.59 and that price will converge to value. The expected return is (26.59 - 21.65) / 21.65 = 22.82%.

Because both price and value are uncertain, analysts often assign probabilities to alternative outcomes (scenario analysis) rather than relying on a single point estimate, and compare a security's recent trading range to one or more estimated value ranges.

### Worked example 3 - scenario-weighted value
A stock trading at 21.65 has three equally likely one-year outcomes: 18.25, 26.59, and 34.93. The probability-weighted value is (1/3)(18.25) + (1/3)(26.59) + (1/3)(34.93) = 26.59, giving an expected return of (26.59 - 21.65) / 21.65 = 22.82%. If the probabilities instead become 30% worst case, 50% base case, and 20% best case, the weighted value is 0.30(18.25) + 0.50(26.59) + 0.20(34.93) = 25.76, an expected return of (25.76 - 21.65) / 21.65 = 18.97%.

### Exhibit 3 - trading range versus value range
A floating-bar (football field) chart places a stock's recent trading-price range beside one or more estimated intrinsic-value ranges so an analyst can see at a glance whether the value range sits above, below, or overlapping the price range.

## 2. Observable measures of company value

Because intrinsic value is unobservable, analysts triangulate using three observable, calculable measures: book value of equity, market capitalization, and enterprise value.

Book value of equity (BVE) is the difference between a firm's book assets and book liabilities from its audited financial statements, and is often expressed per share. Analysts frequently exclude intangible assets such as goodwill from book value because they are inconsistently recorded and can obscure comparisons across firms, especially between acquisitive and organically grown companies.

### Exhibit 4 - book value construction
| Item | Role |
|---|---|
| Book value of assets | Starting point |
| Less: book value of liabilities | Subtracted |
| Equals: book value of equity | Often adjusted to exclude goodwill/intangibles for comparability |
| Book value of equity / shares outstanding | Per-share basis |

### Worked example 4 - book value of equity
A firm reports assets of 800 and liabilities of 600. Book value of equity is 800 - 600 = 200. With 10 shares outstanding, book value per share is 200 / 10 = 20.00.

Market capitalization is price per share times shares outstanding; unlike book value, it changes continuously as price moves. The price-to-book ratio (P/B) compares market capitalization (or price) to book value (or book value per share); a lower P/B suggests a cheaper share, but P/B comparisons are only meaningful across firms with similar leverage, since leverage magnifies the equity claim on a given asset base.

### Worked example 5 - market capitalization and P/B
A firm has 10 million shares outstanding priced at 95, giving market capitalization of 950 million. With book value of equity of 200 million, P/B is 950 / 200 = 4.75. A peer with market capitalization of 20 million and book value of equity of 5 million has P/B of 20 / 5 = 4.00 and is the cheaper share by this measure, provided the two firms have comparable leverage.

Enterprise value (EV) takes the perspective of a potential acquirer: it is the market value of equity plus the market value of debt and preferred shares, minus cash and short-term investments (since an acquirer could use that cash to help fund the purchase or retire debt). Because EV captures the claims of both debtholders and shareholders, it supports comparisons across firms with different capital structures better than equity-only measures, and EV-based multiples (EV divided by revenue or an operating-profit measure such as EBITDA) are not currency-neutral but are structure-neutral.

### Exhibit 5 - enterprise value build-up
| Component | Sign |
|---|---|
| Market value of equity | + |
| Market value of debt | + |
| Market value of preferred shares | + |
| Cash and short-term investments | - |
| = Enterprise value | |

### Worked example 6 - enterprise value and EV multiple
A firm has market value of equity of 950, market value of debt of 500, no preferred shares, and cash of 100. Enterprise value is 950 + 500 - 100 = 1,350. With EBITDA of 150, the EV/EBITDA multiple is 1,350 / 150 = 9.00.

## 3. Equity valuation models

Equity valuation models fall into three major categories. Absolute (fundamental) approaches include present value models and asset-based models; relative approaches use multiples compared to peers. Each category carries distinct advantages and disadvantages.

Present value models discount expected future cash flows at a required rate of return. The cash flow metric varies: dividends (for mature, stable-payout firms, discounted at the required return on equity), free cash flow to equity or FCFE (cash flow available to shareholders after operating costs, investment, and net debt changes, appropriate for firms with less consistent payout), free cash flow to the firm or FCFF (cash available to both debt and equity holders, discounted at the weighted average cost of capital, useful when leverage is high or changing), and residual income (net income in excess of a charge for the cost of equity capital, useful when book value is undistorted but dividends or free cash flow are unreliable). Present value models are flexible and directly tied to financial-statement drivers, but they are sensitive to input assumptions and require significant forecasting detail.

### Exhibit 6 - present value model comparison
| Model | Cash flow metric | Discount rate | Best suited to |
|---|---|---|---|
| Dividend discount | Dividends | Required return on equity | Mature firms with stable, consistent dividends |
| FCFE | Free cash flow to equity | Required return on equity | Firms with inconsistent or no dividends, stable capital structure |
| FCFF | Free cash flow to the firm | Weighted average cost of capital | Firms with high or changing leverage |
| Residual income | Net income less an equity capital charge | Required return on equity | Firms without book-value distortions, inconsistent dividends, or negative free cash flow |

### Worked example 7 - FCFF and FCFE
A firm reports cash flow from operations of 900, interest expense of 80 (tax rate 25%), and capital expenditures of 400, with no new debt issuance during the period. FCFF is 900 + 80(1 - 0.25) - 400 = 560. FCFE is 900 - 400 + 0 = 500.

### Worked example 8 - residual income valuation
A firm has current book value of equity of 40.00, expects residual income of 4.00 next year only, and a terminal value in excess of book value at that point of 6.00. At a required return of 10%, intrinsic value is 40.00 + 4.00/1.10 + 6.00/1.10 = 49.09.

Asset-based models estimate value by summing the fair market value of a firm's assets and subtracting liabilities, useful when asset market values are readily observable (such as commodity or real-estate holdings) or for valuing a division or a liquidation, but they largely ignore going-concern earning power, competitive position, and management effectiveness.

Relative valuation uses multiples such as price-to-earnings (P/E), price per share divided by earnings per share, or EV/EBITDA, comparing a firm's multiple to a peer or composite average. A firm's multiple above the comparison group suggests overvaluation; below suggests undervaluation, holding growth and risk comparable. Relative valuation is simple and easy to apply across peers but can mask company-specific differences in growth, risk, or accounting choices, and multiples built on negative denominators (such as negative earnings) are not economically meaningful.

### Worked example 9 - P/E comparison
A firm trades at 95 per share with earnings per share of 10.00, giving a trailing P/E of 95 / 10.00 = 9.50. A peer composite average P/E is 8.00. The firm's higher multiple suggests it is priced richer than the composite, all else equal.

Because every model is a simplification, analysts often combine estimates from several approaches, sometimes weighting each by their confidence in its assumptions, to form a synthesis view of intrinsic value.

### Exhibit 7 - reconciling approaches
| Input | Weight scenario A | Weight scenario B |
|---|---:|---:|
| DCF estimate | Equal weight | Higher weight |
| Comparables estimate | Equal weight | Higher weight |
| Residual income estimate | Equal weight | Lower weight |

### Worked example 10 - weighted synthesis of estimates
Three models estimate a stock's value at 16.13 (DCF), 18.58 (comparables), and 33.71 (residual income); the stock trades at 21.65. Weighted equally, the blended estimate is (16.13 + 18.58 + 33.71) / 3 = 22.81, or (22.81 - 21.65) / 21.65 = 5.36% above price. Reweighted to 45% DCF, 45% comparables, and 10% residual income, the blended estimate is 0.45(16.13) + 0.45(18.58) + 0.10(33.71) = 18.99, or (18.99 - 21.65) / 21.65 = -12.29% below price - a materially different conclusion driven by how much weight the outlying residual-income estimate receives.

## Summary

LM5 separates the observable (market price, book value, market capitalization, enterprise value) from the unobservable (intrinsic value), and organizes valuation practice into present value, asset-based, and relative approaches. The exam risk is mostly conceptual: knowing which measure or model fits which situation, correctly building enterprise value and free cash flow from their components, and recognizing that blending multiple estimates can change the valuation conclusion depending on the weights used.
