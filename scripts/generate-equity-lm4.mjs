import {mkdir,writeFile} from 'node:fs/promises';
const root=process.cwd(),lessonId='equity-04-sources-of-equity-returns',topicId='equity-investments',moduleId='EQ-LM4';
const los=[
 'describe features and uses of dividends, share repurchases, stock splits, and reverse stock splits',
 'describe dividend payment chronology',
 'calculate price and total return for equity securities'
];
const formulas=[
 ['ex-dividend-price-change-eq-04','Ex-Dividend Price Change Decomposition','Observed price change = Dividend effect + market effect + company-specific effect',{Dividend:'expected cash dividend per share as a price effect',Market:'broad market price movement over the same interval',CompanySpecific:'residual issuer-specific price effect'},'If a stock falls 4.62%, the dividend effect is -2.55%, and the market effect is -1.17%, the company-specific effect is -0.90%.','Treating the whole ex-dividend price drop as the dividend effect.'],
 ['price-return-no-dividend-eq-04','Holding-Period Return without Dividends','r_E = (P_{t+1} - P_t) / P_t',{P_t:'share price at the beginning of the holding period',P_t1:'share price at the end of the holding period'},'A purchase at 20.00 and sale at 22.50 gives (22.50 - 20.00) / 20.00 = 12.50%.','Adding a dividend when no dividend was received.'],
 ['total-return-with-dividend-eq-04','Holding-Period Return with Dividends','r_E = (P_{t+1} - P_t + D_{t+1}) / P_t',{D_t1:'cash dividend received during or at the end of the period',P_t:'beginning price',P_t1:'ending price'},'A stock bought at 20.00, sold at 22.50, with a 1.00 dividend returns 17.50%.','Dividing by ending price or omitting the dividend.'],
 ['reinvested-dividend-future-value-eq-04','Future Value of Reinvested Dividend','FV(D) = D x (1 + r_f)^fraction',{D:'cash dividend reinvested or carried forward',r_f:'risk-free rate or reinvestment rate for the remaining period',fraction:'portion of the holding period remaining'},'A 1.00 dividend reinvested for half a year at 1% becomes 1.005.','Assuming a mid-period dividend has the same value as an end-period dividend.'],
 ['reinvested-dividend-return-eq-04','Return with Share Reinvestment','r_E = [P_{t+1} x (1 + D / P_D) - P_t] / P_t',{P_D:'share price when the dividend is reinvested',D:'cash dividend per original share',P_t:'beginning price',P_t1:'ending price'},'With P_t=20, D=1, P_D=21, and P_t1=22.50, return is [22.50 x (1+1/21)-20]/20 = 17.857%.','Adding the dividend as cash after it has already bought fractional shares.'],
 ['equity-price-one-period-eq-04','One-Period Equity Price','P_t = [E(P_{t+1}) + E(D_{t+1})] / (1 + r_e)',{'E(P_t1)':'expected future share price','E(D_t1)':'expected dividend at the end of the period',r_e:'required equity return or discount rate'},'A 55 target plus 2.50 dividend discounted at 12% gives 51.34.','Discounting only the price target when a dividend is expected.'],
 ['equity-price-multiperiod-eq-04','Multi-Period Equity Price','P_t = sum[D / (1 + r_e)^i] + E(P_{t+n}) / (1 + r_e)^n',{D:'constant expected dividend each period',n:'number of periods',r_e:'required equity return','E(P_tn)':'expected terminal share price'},'Three 2.50 dividends plus a 65 terminal price at 12% give 52.27.','Forgetting to discount each dividend by its own timing.']
].map(([id,name,expression,variables,workedExample,commonMistake])=>({id,name,expression,variables,workedExample,commonMistake,meaning:'A source-supported Equity LM4 relationship for decomposing equity returns or pricing expected equity cash flows.',intuition:'Separate price appreciation, cash distributions, reinvestment timing, and discounting before calculating.',relatedLessonId:lessonId,officialModuleId:moduleId,relatedLearningOutcome:los[2],tags:['equity investments','LM4','returns']}));
const specs=[
 ['regular cash dividend','A discretionary cash distribution usually paid on a consistent schedule by mature issuers.','A legally required payment whenever earnings are positive.','A mandatory liquidation of the firm.'],
 ['special dividend','A one-time or supplemental cash distribution, often tied to unusually high cash or a specific transaction.','A permanent commitment to raise future dividends.','A distribution paid only in new shares.'],
 ['liquidating dividend','A return of capital when a firm sells assets, exits operations, or distributes more than retained earnings.','A normal quarterly earnings distribution.','A stock split that increases share count.'],
 ['share repurchase','A company buys back its own shares, giving selling shareholders cash and reducing shares outstanding.','Every shareholder receives the same cash amount.','It always increases shares outstanding.'],
 ['repurchase flexibility','Repurchases allow variable cash distributions and can be tax efficient when capital gains are taxed below dividends.','They are less flexible than regular dividends.','They force every shareholder to sell.'],
 ['stock dividend','A proportional distribution of additional shares that leaves each holder with the same ownership percentage.','A cash payout from retained earnings.','A buyback of outstanding shares.'],
 ['stock split','An increase in share count and proportional decrease in price per share with no direct change in equity market value.','A taxable cash distribution.','A decrease in share count and higher price.'],
 ['reverse split','A reduction in share count and proportional increase in price per share, often used after major price declines.','An increase in shares outstanding.','A recurring cash dividend.'],
 ['life-cycle payout pattern','Young growth firms usually reinvest; mature cash-generating firms are more likely to distribute cash.','All profitable firms must pay high dividends.','Firms with high growth opportunities always liquidate.'],
 ['dividend signaling','Stable dividends can signal confidence, while cuts may signal weaker future cash generation.','Dividend changes contain no information.','Only share splits signal management views.'],
 ['declaration date','The board announces the dividend amount, record date, and payment date.','The first date the stock trades without the dividend.','The date cash is actually paid only.'],
 ['ex-dividend date','The first trading day the buyer is not entitled to the upcoming dividend, usually just before record date.','The day the board approves the dividend.','The day dividends are reinvested by default.'],
 ['holder-of-record date','The issuer identifies shareholders entitled to the dividend.','The day before the stock trades without the dividend.','A date used only for stock splits.'],
 ['payment date','The issuer distributes the cash dividend to entitled shareholders.','The date the dividend is announced.','The date the stock price mechanically rises by the dividend.'],
 ['ex-dividend price effect','Holding other influences constant, price declines by approximately the cash dividend on the ex-dividend date.','Price must rise by the dividend amount.','Price is unaffected by dividend entitlement.'],
 ['ex-date residual','Observed ex-date return also reflects market-wide and company-specific price movements.','Observed price change is exactly the dividend effect.','Company-specific changes cannot occur on ex-dates.'],
 ['no-dividend return','Return equals price change divided by beginning price.','Return equals ending price divided by dividend.','Return must always be positive.','price-return-no-dividend-eq-04'],
 ['dividend-paying return','Return includes ending price minus beginning price plus the dividend, all divided by beginning price.','Return excludes distributions.','Return divides by ending price.','total-return-with-dividend-eq-04'],
 ['split-adjusted return','Prices and dividends must be adjusted consistently for stock splits or reverse splits.','Splits change return by themselves.','Only ending price needs adjustment.'],
 ['cash dividend reinvestment','A dividend received before period end may earn a reinvestment return before final measurement.','A mid-period dividend has zero time value.','It must be ignored in total return.','reinvested-dividend-future-value-eq-04'],
 ['share dividend reinvestment','Reinvesting the dividend in the same share creates fractional shares whose ending value affects return.','The investor keeps exactly one share.','The dividend is added twice.','reinvested-dividend-return-eq-04'],
 ['price-only index return','Measures capital appreciation without reinvested dividends.','Always equals total return.','Includes dividend reinvestment by definition.'],
 ['total return index','Measures price change plus reinvested distributions.','Ignores dividends.','Can only be calculated for one stock.'],
 ['capital appreciation component','The price-index portion divided by the total-return index indicates the capital-gain share of total performance.','It is always 100%.','It equals the cash dividend yield.'],
 ['one-period no-dividend price','Current price is expected future price discounted at the required return.','Current price equals future price without discounting.','Current price equals dividend divided by price.','equity-price-one-period-eq-04'],
 ['one-period dividend price','Current price discounts both expected future price and expected dividend.','Only the dividend is discounted.','Only historical price matters.','equity-price-one-period-eq-04'],
 ['multi-period price','Current price is the present value of interim dividends plus expected terminal price.','Terminal price is ignored.','All dividends are discounted for one period only.','equity-price-multiperiod-eq-04'],
 ['required equity return','The discount rate shareholders apply to expected equity cash flows.','A risk-free rate that never changes.','The issuer coupon rate.'],
 ['terminal-price weight','For short horizons, present value of terminal price often dominates interim dividends.','Interim dividends always dominate.','Terminal value has no valuation role.'],
 ['practice price return','A stock bought at 50 and sold at 58 with no dividend returns 16.0%.','It returns 8.0%.','It returns 58.0%.','price-return-no-dividend-eq-04'],
 ['practice total return','A stock bought at 50, sold at 58, and paying 3 returns 22.0%.','It returns 16.0%.','It returns 6.0%.','total-return-with-dividend-eq-04'],
 ['practice ex-date decomposition','A -4.0% observed change with -1.5% dividend and -0.5% market effects leaves -2.0% company-specific effect.','The company-specific effect is +2.0%.','The dividend effect alone explains everything.','ex-dividend-price-change-eq-04'],
 ['practice dividend FV','A 1.00 dividend reinvested at 1% for half a year is about 1.005.','It is exactly 1.100.','It is zero until year end.','reinvested-dividend-future-value-eq-04'],
 ['practice one-period price','A 60 target and 2 dividend discounted at 10% gives 56.36.','It gives 62.00.','It gives 54.55.','equity-price-one-period-eq-04'],
 ['practice multi-period price','Three 2 dividends and a 70 terminal price discounted at 10% give about 57.90.','It gives 76.00.','It ignores the terminal price.','equity-price-multiperiod-eq-04'],
 ['dividend predictability','Dividend policies are often more stable than capital gains, though never guaranteed.','Capital gains are more predictable than dividends.','Both are legally fixed.'],
 ['buyback and ownership','Non-selling holders own a larger proportional interest after shares are repurchased.','Their proportional interest always falls.','Ownership percentages are unrelated to shares outstanding.'],
 ['cash dividend tax timing','Cash dividends are generally taxed when received, subject to jurisdictional rules.','Taxes are always deferred until shares are sold.','Dividends are never taxable.'],
 ['repurchase tax timing','Shareholders who do not sell usually avoid immediate taxable cash income from the buyback.','All holders receive taxable cash immediately.','Only the issuer is taxed.'],
 ['reverse split motivation','A very low share price may motivate a reverse split to preserve listing appeal or meet listing thresholds.','Reverse splits are usually a reward after large price gains.','Reverse splits distribute cash.'],
 ['stock split motivation','A high share price may motivate a split to improve accessibility and trading appeal.','A split raises intrinsic value mechanically.','A split reduces ownership proportion for every holder.'],
 ['record date trap','Buying on record date may be too late if the ex-dividend date has passed.','Record date always determines buyer entitlement.','Payment date controls entitlement.'],
 ['reinvestment benefit','Reinvested dividends can materially increase long-run total returns relative to price-only returns.','Reinvestment never changes return.','Reinvestment always reduces shares owned.'],
 ['supplementary payout choice','A cash-rich mature issuer with limited reinvestment opportunities is more likely to distribute cash.','An early-stage high-growth issuer must distribute all profits.','Payout policy is independent of investment opportunities.'],
 ['supplementary split arithmetic','A 3-for-1 split turns 100 shares at 90 into 300 shares near 30 before market movement.','It turns 100 shares into 33.33 shares.','It triples market value mechanically.'],
 ['supplementary reverse split arithmetic','A 1-for-4 reverse split turns 400 shares at 5 into 100 shares near 20 before market movement.','It turns 400 into 1,600 shares.','It cuts market value by 75%.'],
 ['supplementary ex-date return','A 30 stock with a 0.60 dividend has a -2.0% dividend effect before market and issuer-specific moves.','The dividend effect is +2.0%.','The dividend effect is -0.2%.','ex-dividend-price-change-eq-04'],
 ['supplementary reinvested return','If a 1 dividend buys shares at 25 and ending price is 30, each original share gains 0.04 extra ending shares.','The investor must still own exactly one share.','The dividend is lost.','reinvested-dividend-return-eq-04'],
 ['supplementary present value','A farther terminal price contributes less today when the required return is higher.','Higher discount rates increase present value.','Timing is irrelevant.','equity-price-multiperiod-eq-04'],
 ['supplementary total return mix','Total return can be split into price appreciation and distribution/reinvestment components.','Total return has no components.','Only dividends count as equity return.']
];
const questions=[],cards=[];for(let i=0;i<specs.length;i++){const [concept,correct,w1,w2,formulaId]=specs[i],pos=i%3,choices=[w1,w2];choices.splice(pos,0,correct);const outcome=i<10?los[0]:i<16?los[1]:los[2],supplementary=i>=40;questions.push({id:`eq-lm4-q-${String(i+1).padStart(3,'0')}`,lessonId,topicId,officialModuleId:moduleId,officialLearningOutcome:outcome,supplementary,difficulty:i%5===0?'hard':i%3===0?'medium':'easy',estimatedSeconds:formulaId?100:75,stem:`Which statement best describes ${concept}?`,choices,correctChoiceIndex:pos,explanation:`${correct} This follows official 2027 Equity LM4's treatment of equity distributions, dividend chronology, or equity return and price calculations.`,incorrectChoiceExplanations:choices.map((choice,k)=>k===pos?`Correct: ${correct}`:`${choice} conflicts with the LM4 relationship or chronology.`),relatedFormulaIds:formulaId?[formulaId]:[],tags:['equity investments','LM4']});cards.push({id:`eq-lm4-fc-${String(i+1).padStart(3,'0')}`,lessonId,topicId,officialModuleId:moduleId,officialLearningOutcome:outcome,supplementary,front:`LM4: ${concept}?`,back:correct,tags:['equity investments','LM4']});}
const lesson=`# Sources of Equity Returns

Official 2027 Equity LM4 (PDF pp. 85-113; printed pp. 75-103) explains how cash distributions, share repurchases, split mechanics, dividend timing, price change, dividend reinvestment, and expected future cash flows create equity returns.

## Learning outcomes
${los.map((x,i)=>`${i+1}. ${x}.`).join('\n')}

## 1. Payout and share-count actions

Equity investors receive return from price appreciation and, when the issuer chooses, distributions. Regular cash dividends are discretionary but often stable for mature companies. Special dividends are one-time or supplemental payments. Liquidating dividends return capital when operations or assets are wound down. Share repurchases distribute cash only to sellers, reduce shares outstanding, and may be preferred when tax treatment or payout flexibility matters. Stock dividends and splits change share count and price per share without directly changing proportional ownership or company value.

### Exhibit 1 - action map
| Action | Cash to holder? | Share count effect | Typical use |
|---|---:|---:|---|
| Regular dividend | Yes, to all eligible holders | None | Stable cash distribution |
| Special dividend | Yes | None | One-time excess cash |
| Repurchase | Only to sellers | Down | Flexible payout or capital structure choice |
| Stock dividend/split | No | Up | Lower price per share |
| Reverse split | No | Down | Raise price per share after decline |

### Worked example 1 - repurchase versus dividend
A company with 100 shares at 20 distributes 500 in cash. A 5 per share dividend pays every share owner. A repurchase at 20 buys back 25 shares; non-selling holders now own a larger percentage of the smaller share base.

### Exhibit 2 - payout policy signals
Stable dividends can signal confidence in cash generation, while dividend cuts can signal pressure. Repurchases are less commitment-like because firms can vary buyback amounts as opportunities and cash balances change.

### Worked example 2 - split mechanics
A 4-for-1 split changes 100 shares at 80 into 400 shares near 20 before market movement. A 1-for-4 reverse split changes 400 shares at 5 into 100 shares near 20. The proportional ownership claim is unchanged in both cases.

## 2. Dividend payment chronology

Dividend entitlement follows a sequence. Declaration date is the board announcement. Ex-dividend date is the first trading date on which a buyer no longer receives the upcoming dividend. Holder-of-record date identifies entitled shareholders. Payment date is when cash is distributed. The ex-dividend date normally matters most for price behavior because the share no longer carries the upcoming cash distribution.

### Exhibit 3 - chronology
Declaration date -> ex-dividend date -> holder-of-record date -> payment date.

### Worked example 3 - finding the ex-date
If the record date is Thursday 10 January and ordinary settlement convention places the ex-dividend date one business day earlier, the expected ex-dividend date is Wednesday 9 January.

### Exhibit 4 - ex-dividend decomposition
Observed price change = dividend effect + broad market effect + company-specific effect. The dividend effect is only one part of the observed return on the ex-dividend date.

### Worked example 4 - ex-date residual
A stock falls 4.62%. The cash dividend effect is -2.55% and the market index falls 1.17%. The company-specific residual is -0.90%, because -4.62% = -2.55% - 1.17% - 0.90%.

## 3. Equity total return

For a non-dividend-paying stock, holding-period return is price change divided by beginning price. If a cash dividend is received, total return adds the dividend to the price change. If the issuer has split or reverse split its stock, the beginning price, ending price, dividend per share, and share count must be stated on a consistent basis.

### Exhibit 5 - holding-period formulas
| Case | Formula |
|---|---|
| No dividend | (Ending price - beginning price) / beginning price |
| Dividend received | (Ending price - beginning price + dividend) / beginning price |
| Split adjustment | Restate price and dividend per share consistently |

### Worked example 5 - no dividend return
Buying at 20.00 and selling at 22.50 gives (22.50 - 20.00) / 20.00 = 12.50%.

### Worked example 6 - dividend return
Buying at 20.00, receiving 1.00, and selling at 22.50 gives (22.50 - 20.00 + 1.00) / 20.00 = 17.50%.

### Exhibit 6 - reinvestment choices
| Dividend use | Return effect |
|---|---|
| Held as cash to period end | Include future value of the cash |
| Reinvested at risk-free rate | Compound for remaining time |
| Reinvested in shares | Ending value includes fractional shares |

### Worked example 7 - reinvested dividend
A 1.00 dividend reinvested halfway through the year at 1% grows to 1.005. If it instead buys stock at 21 and final price is 22.50, the original share has 1 + 1/21 ending shares, producing [22.50 x (1 + 1/21) - 20] / 20 = 17.857%.

### Exhibit 7 - price-only versus total return
Price-only returns isolate capital appreciation. Total return includes dividends and reinvestment. Over long horizons, reinvested dividends can explain a large share of total index performance.

## 4. Equity price from expected returns

Current equity price is the present value of expected future distributions plus expected future selling price. With no dividends, price is the expected future price discounted at the required equity return. With dividends, expected distributions are also discounted. For multiple periods, each dividend is discounted by its timing and the terminal price is discounted over the full horizon.

### Exhibit 8 - pricing logic
| Horizon | Cash flows included |
|---|---|
| One period, no dividend | Expected future price |
| One period, dividend | Expected future price plus expected dividend |
| Multi-period | Interim dividends plus terminal price |

### Worked example 8 - present value price
A one-year target of 55 and expected dividend of 2.50 at a 12% required return imply (55 + 2.50) / 1.12 = 51.34. A three-year 65 target with 2.50 paid annually at 12% implies 2.50/1.12 + 2.50/1.12^2 + 67.50/1.12^3 = 52.27.

## Summary

LM4 links corporate payout choices to investor return measurement. The exam risk is mostly chronology and calculation discipline: know who receives a dividend, adjust splits consistently, include dividend timing, and discount expected equity cash flows at the required equity return.
`;
await mkdir(`${root}/public/content/equity`,{recursive:true});await mkdir(`${root}/src/data/questions`,{recursive:true});await mkdir(`${root}/src/data/flashcards`,{recursive:true});await mkdir(`${root}/src/data/formulas`,{recursive:true});
await writeFile(`${root}/public/content/equity/04-sources-of-equity-returns.md`,lesson);await writeFile(`${root}/src/data/questions/${lessonId}.json`,JSON.stringify(questions,null,2));await writeFile(`${root}/src/data/flashcards/${lessonId}.json`,JSON.stringify(cards,null,2));await writeFile(`${root}/src/data/formulas/${lessonId}.json`,JSON.stringify(formulas,null,2));
console.log({questions:questions.length,cards:cards.length,formulas:formulas.length,official:questions.filter(x=>!x.supplementary).length,supplementary:questions.filter(x=>x.supplementary).length,answers:[0,1,2].map(i=>questions.filter(q=>q.correctChoiceIndex===i).length)});
