# The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models

Official 2027 Equity LM12 (PDF pp. 476-514; printed pp. 467-505) explains how the capital asset pricing model (CAPM) and the market model estimate a company's required return on equity, how beta and the equity market risk premium (MRP) are estimated in practice, and how arbitrage pricing theory (APT) and multi-factor models extend single-factor CAPM to multiple sources of systematic risk.

## Learning outcomes
1. explain the use of the CAPM and the market model to estimate a company's required return on equity.
2. describe the arbitrage pricing theory and the importance of multi-factor models used in equity investing.

## 1. The CAPM, the market model, and beta estimation

A company's cost of equity is the discount rate applied to free cash flow to equity (FCFE), and it is also a required input into the weighted average cost of capital (WACC) used to discount free cash flow to the firm (FCFF). Every present value model used in earlier Equity modules assumed a discount rate; this module addresses where that rate comes from.

### Exhibit 1 - the role of the cost of equity in company valuation
| Valuation input | Role of the cost of equity |
|---|---|
| FCFE valuation | Used directly as the discount rate for free cash flow to equity |
| FCFF valuation | A required-return input into the weighted average cost of capital (WACC) |
| Present value models generally | Determines how heavily near-term versus distant cash flows are weighted |

The capital asset pricing model (CAPM) is a single-factor model stating that a security's expected return depends on the risk-free rate, the expected equity market risk premium (MRP), and the security's beta - its sensitivity to market movements.

E(r_i) = r_f + beta_i x (E(r_m) - r_f)

This is also known as the security market line (SML) equation. Beta reflects the ratio of a security's covariance with the market to the market's variance, which can equivalently be expressed using the correlation between the security and the market and their respective standard deviations of returns.

beta_i = Cov(r_i, r_m) / Var(r_m) = (rho_(i,m) x sigma_i) / sigma_m

### Worked example 1 - CAPM required return
An analyst estimates a beta of 1.30 for a consumer electronics manufacturer. The risk-free rate is 3.5% and the expected return on the market is 9.0%, giving an expected MRP of 9.0% - 3.5% = 5.5%. The required return on equity is E(r_i) = 3.5% + 1.30 x 5.5% = 3.5% + 7.15% = 10.65%.

### Worked example 2 - beta from correlation and standard deviations
A packaging company's stock return has a standard deviation of 38%, the market's return standard deviation is 19%, and the correlation between the two is 0.55. Beta is 0.55 x 38% / 19% = 1.10. With the same 3.5% risk-free rate and 5.5% MRP as Worked example 1, the required return is 3.5% + 1.10 x 5.5% = 9.55%. Holding the risk-free rate and MRP constant, differences in beta are the only source of variation in required-return estimates across companies at a single point in time - a rise in correlation alone, with both standard deviations unchanged, raises beta and therefore the required return.

In practice, analysts rarely compute beta directly from covariance and standard deviations; instead, they estimate it through linear regression of historical returns, as introduced in the Quantitative Methods curriculum. Reported beta estimates from data providers commonly reflect an adjustment toward the market average of 1.0, since betas tend to mean-revert over time.

Adjusted BETA = w_1 x Raw BETA + w_2 x 1.0, where w_2 = 1 - w_1

### Worked example 3 - adjusted beta
A data provider reports a raw regression beta of 1.35 for a logistics company. Applying the commonly used weighting scheme of w_1 = 0.67 and w_2 = 0.33, the adjusted beta is 0.67 x 1.35 + 0.33 x 1.0 = 0.9045 + 0.33 = 1.23. Because the raw beta exceeds 1.0, the adjustment pulls the estimate toward 1.0; for a raw beta below 1.0, the same weighting scheme would pull the adjusted beta upward instead.

### Exhibit 2 - beta estimation approaches
| Approach | Basis | Practical note |
|---|---|---|
| Covariance/correlation decomposition | Beta = Cov(i,m) / Var(m) | Mathematically correct but rarely used directly in practice |
| Regression on excess returns | Regress (r_i - r_f) on (r_m - r_f) | Requires a risk-free rate series in addition to asset and market returns |
| Market model regression | Regress r_i directly on r_m | Omits the risk-free rate series, so it is easier to implement |
| Adjusted beta | Weighted average of raw beta and 1.0 | Accounts for expected mean reversion in forward-looking use |

The market model regresses a security's returns directly on the market's returns without first subtracting the risk-free rate, producing a beta estimate similar to the excess-return regression while requiring less data.

r_(i,t) = alpha_i + beta_i x r_(m,t) + epsilon_(i,t)

### Worked example 4 - the market model in practice
An analyst runs a market model regression of a regional bank's weekly stock returns against a broad market index over the trailing two years, obtaining a raw beta of 1.18 and a correlation of 0.58 with the index. Because the market model omits the risk-free rate from the regression, the analyst can update the estimate as new return data arrive without needing a matching risk-free-rate series for every period - one reason data providers typically report market-model-based betas rather than excess-return regression betas by default.

Rather than estimate a single company's beta directly, analysts may instead estimate an industry beta from a set of comparable companies facing similar business risk, then adjust it for the specific company's financial leverage. The comparable companies' average levered beta is first unlevered to remove the effect of their financial leverage.

beta_u = beta_(L,Comps) / [1 + (1 - t) x (D / MVE)]

### Worked example 5 - unlevering an industry beta
An analyst identifies five comparable industrial equipment manufacturers with an average levered beta of 1.40, an average debt-to-market-value-of-equity ratio of 50%, and an average tax rate of 25%. The unlevered beta is 1.40 / [1 + (1 - 0.25) x 0.50] = 1.40 / 1.375 = 1.02, representing the estimated asset risk of the comparable group with the effect of financial leverage removed.

The unlevered beta can then be relevered using the specific financial leverage of the company being valued.

beta_(L,firm) = beta_u x [1 + (1 - t) x (D_firm / MVE_firm)]

### Worked example 6 - relevering beta for the target company
A private industrial equipment company being valued for a prospective IPO has a debt-to-market-value-of-equity ratio of 80% and a tax rate of 28% - both higher than the comparable group in Worked example 5. Using the unlevered beta of 1.02, the company's relevered beta is 1.02 x [1 + (1 - 0.28) x 0.80] = 1.02 x 1.576 = 1.61. Because the target company carries substantially more leverage than the comparable group, its relevered beta (1.61) exceeds both the comparable group's average levered beta (1.40) and its own unlevered beta (1.02) - consistent with the general rule that a levered beta is never lower than the unlevered beta from which it was derived.

The industry-comparable approach is especially useful when a single company's own regression beta is statistically noisy (a low R-squared and high standard error), when the company is privately held with no trading history, or when the company has recently and materially changed its financial leverage.

The expected equity MRP is the incremental return investors demand for holding risky equities rather than a risk-free asset. In markets outside the most developed economies, a country risk premium (CRP) is added to a developed-market MRP before multiplying by beta.

E(r_i) = r_f + beta_i x (MRP_developed + CRP), where CRP = Sovereign bond yield spread x (Equity market standard deviation / Bond market standard deviation)

### Exhibit 3 - MRP estimation approaches
| Approach | Basis | Key consideration |
|---|---|---|
| Historical | Average of historical stock index returns less average risk-free security returns | Arithmetic averages exceed geometric averages; long-term government securities are generally preferred over short-term bills |
| Forward-looking (implied) | Current index price and forecast cash flows solved for the implied expected return | More consistent with the forward-looking nature of a discount-rate estimate, but sensitive to growth assumptions |
| Country risk premium (CRP) | Sovereign bond yield spread scaled by the ratio of equity to bond market volatility | Added to a developed-market MRP for markets outside the most developed economies |

### Worked example 7 - required return with a country risk premium
An analyst covers a publicly traded conglomerate in a developing market with an adjusted beta of 1.20. The country's EUR-denominated sovereign bonds trade at a 200-basis-point spread over a 4.5% developed-market risk-free rate. The country's annualized equity market volatility is 2.5 times its bond market volatility, and the analyst uses a 5.0% MRP for a developed-market benchmark. The CRP is 2.0% x 2.5 = 5.0%, giving a combined risk premium of 5.0% + 5.0% = 10.0%. The required return on equity is 4.5% + 1.20 x 10.0% = 4.5% + 12.0% = 16.5% - well above what the CAPM alone would imply using only the developed-market MRP.

### Exhibit 4 - historical MRP estimates illustrate methodological sensitivity
| Method | Effect on the estimated MRP |
|---|---|
| Arithmetic average of stock and bill returns | Highest of the four combinations |
| Geometric average of stock and bill returns | Lower than the arithmetic average using the same data |
| Arithmetic average of stock and bond returns | Lower than the stock-versus-bill arithmetic average, since bonds carry a maturity premium over bills |
| Geometric average of stock and bond returns | Lowest of the four combinations |

A forward-looking, or implied, MRP can be estimated from a constant-growth (Gordon growth) model applied to a market index: the same relationship used to value an individual dividend-paying stock in an earlier Equity module, here applied to an index's current price, next-period dividend, and long-run growth rate.

### Worked example 8 - an implied market risk premium
A broad market index trades at 6,000 and is expected to pay dividends of 120 over the next year, with a long-run dividend growth rate of 5.0%. The implied expected market return is E(r_m) = 120 / 6,000 + 5.0% = 2.0% + 5.0% = 7.0%. With a current government bond yield of 4.2%, the implied MRP is 7.0% - 4.2% = 2.8%.

## 2. Arbitrage pricing theory and multi-factor models

The CAPM recognizes only one source of systematic risk: market risk. Arbitrage pricing theory (APT) generalizes this to a multi-factor framework in which a security's expected return depends on its sensitivity to several systematic risk factors, without specifying what those factors are or how many exist.

E(r_i) = r_f + beta_(i,1) x E(f_1) + beta_(i,2) x E(f_2) + ... + beta_(i,k) x E(f_k)

### Worked example 9 - a general two-factor APT application
A stock has a beta of 0.80 to a first systematic factor with an expected risk premium of 4.0%, and a beta of 1.20 to a second factor with an expected risk premium of 2.5%. With a 3.0% risk-free rate, the required return is E(r_i) = 3.0% + 0.80 x 4.0% + 1.20 x 2.5% = 3.0% + 3.2% + 3.0% = 9.2%. Unlike the CAPM, APT does not require that either factor be the market portfolio.

### Exhibit 5 - CAPM versus APT
| Feature | CAPM | APT / multi-factor models |
|---|---|---|
| Number of risk factors | One (market risk) | Multiple, unspecified in number or identity by the theory |
| Factor identity | The market portfolio | Determined empirically; may include market, macroeconomic, or company-level variables |
| Average-risk stock's factor exposure | Beta of 1.0 to the market | Beta of 1.0 to the market factor (if included) and approximately zero to other factors |

A widely used practical implementation adds three additional empirically motivated factors to the market factor: firm size, firm value, and price momentum.

### Exhibit 6 - four-factor model components
| Factor | Construction | Positive exposure means |
|---|---|---|
| Market (market factor) | Excess return on the market portfolio | Same interpretation as CAPM beta |
| Size (SMB, small minus big) | Long small-cap stocks, short large-cap stocks | Performs relatively well when small stocks outperform large stocks |
| Value (HML, high minus low) | Long high book-to-market (value) stocks, short low book-to-market (growth) stocks | Performs relatively well when value stocks outperform growth stocks |
| Momentum (UMD, up minus down) | Long recent winners, short recent losers | Performs relatively well when recent outperformers keep outperforming |

E(r_i) = r_f + beta_(i,Market) x E(r_m - r_f) + beta_(i,Size) x E(SMB) + beta_(i,Value) x E(HML) + beta_(i,Momentum) x E(UMD)

### Worked example 10 - cost of equity from the four-factor model
A software company has estimated factor betas of 1.15 to the market, -0.25 to size, 0.30 to value, and 0.15 to momentum. Annual factor risk premiums are 6.0% (market), 2.0% (size), 3.5% (value), and 5.0% (momentum), with a 4.0% risk-free rate. The four-factor cost of equity is E(r_i) = 4.0% + 1.15 x 6.0% + (-0.25) x 2.0% + 0.30 x 3.5% + 0.15 x 5.0% = 4.0% + 6.9% - 0.5% + 1.05% + 0.75% = 12.2%. The negative size exposure (a large-cap tilt) is the only factor reducing the estimate below what the market-factor contribution alone would suggest.

### Worked example 11 - contrasting CAPM and four-factor cost-of-equity estimates
Using the same software company's market beta of 1.15 in a single-factor CAPM with a 6.0% MRP and 4.0% risk-free rate gives E(r_i) = 4.0% + 1.15 x 6.0% = 10.9%, versus 12.2% from the four-factor model in Worked example 10. The 1.3-percentage-point difference is fully explained by the three additional factors: the negative size exposure alone would reduce the estimate, but the positive value and momentum exposures more than offset it, so the four-factor model's additional factors raise the required return above the CAPM-only estimate. As with beta itself, a stock's market-factor sensitivity is unlikely to be identical between a single-factor and a multi-factor estimation, so even the portion of the two estimates that appears comparable may not be measuring quite the same thing.

Multi-factor models remain an active area of research: published studies have proposed hundreds of candidate factors, many likely reflecting data mining rather than genuine, persistent sources of systematic risk. Practitioners generally favor distilling this population down to a small set of factors with a plausible economic rationale and consistent empirical support.

## Summary

A company's cost of equity - its required return on equity - is estimated using models of expected return, most commonly the single-factor CAPM, which combines a risk-free rate, an expected market risk premium, and a beta estimate reflecting market sensitivity. Beta may be estimated directly from covariance and standard deviations, through regression (excess-return or market-model form), adjusted toward 1.0 for expected mean reversion, or derived from an unlevered-and-relevered industry comparable set. In markets outside the most developed economies, a country risk premium supplements the market risk premium. Arbitrage pricing theory generalizes the CAPM to multiple systematic risk factors, with the four-factor model (market, size, value, and momentum) as a widely used practical implementation; multi-factor cost-of-equity estimates can differ materially from single-factor CAPM estimates depending on a company's exposure to the additional factors.
