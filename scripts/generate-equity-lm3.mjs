import{mkdir,writeFile}from'node:fs/promises';import path from'node:path';
const root=process.cwd(),lessonId='equity-03-equity-issuance-and-trading',topicId='equity-investments',moduleId='EQ-LM3';
const los=['describe primary and secondary public equity markets and their functions','compare exchange, off-exchange, and over-the-counter equities trading','describe liquidity measures for a publicly listed security and calculate float and average daily volume','describe types of equity indexes'];
const groups=[[
['primary equity market','Issuers sell new or newly public shares to raise ownership capital.','Only existing shares trade between investors.','All trades occur without issuer involvement.'],['secondary equity market','Investors trade previously issued public shares, supporting liquidity and price discovery.','The issuer necessarily receives the trade proceeds.','Only rising markets can operate.'],['initial public offering','A private firm first offers equity to public investors, normally with underwriting.','An existing listed share changes owners.','It is identical to an OTC quote.'],['direct listing','Existing shares begin exchange trading without a traditional underwritten IPO.','A shell company must acquire the issuer.','Every share sold is newly issued.'],['private placement','Equity is offered to a selected investor or investor group rather than the general public.','All exchange participants receive an allocation.','Only existing listed shares may be sold.'],['SPAC','A listed shell raises cash to acquire an unspecified private company within a deadline.','A market maker posts two-sided quotes.','A company repurchases its own shares.'],['back door listing','A private firm acquires a public company to obtain its existing listing.','An issuer creates a market index.','A broker breaks up a block order.'],['seasoned offering','A listed issuer or existing holder offers additional units of a previously issued class.','A company enters public markets for the first time only.','A trade occurs solely between two secondary investors.'],['dilutive follow-on','New shares are issued, reducing existing owners’ proportional claims absent participation.','Existing privately held shares are merely resold.','The outstanding share count is unchanged.'],['non-dilutive follow-on','Existing holders sell shares without increasing shares outstanding.','The issuer creates new shares for investment.','Every existing owner’s proportional claim falls.'],['IPO underpricing','The first-day close exceeds the offer price, implying foregone issuer proceeds versus that close.','Intrinsic value is known with certainty.','Long-run outperformance is guaranteed.'],['prospectus','The offering document describes the issuer, risks, financials, shares, price range, timetable, and use of proceeds.','The final secondary-market order book.','A proxy advisor’s voting recommendation.'],['secondary-market price discovery','Observed trades provide feedback for valuation, financing, compensation, and stakeholder decisions.','It guarantees intrinsic value equals price.','It eliminates market volatility.'],['restricted stock unit','Share-based compensation that becomes transferable after vesting conditions are satisfied.','A freely tradable bond coupon.','A depositary receipt ratio.']],[
['equity exchange','A centralized rules-based venue matches orders during scheduled hours.','A decentralized dealer network only.','A primary issuance document.'],['broker-dealer as agent','The intermediary routes a client order to the exchange rather than taking ownership for itself.','It always becomes the principal counterparty.','It calculates an equity index.'],['designated market maker','A dealer supports orderly continuous trading and price discovery during imbalances.','It underwrites every IPO.','It determines shareholder voting eligibility.'],['market order','An instruction to trade promptly at the best available current prices.','An order that cannot execute above a specified buy price.','A private placement.'],['buy limit order','An order setting the maximum price the investor will pay.','An instruction to sell below any price.','A guaranteed immediate execution.'],['sell limit order','An order setting the minimum price the investor will accept.','An instruction to buy at any available price.','A guaranteed immediate execution.'],['market depth','The size of orders at or very near the best bid and ask.','Only the distance between bid and ask.','The number of listed companies.'],['market breadth','The number and dispersion of orders across nearby price levels.','The issuer’s market float.','The speed of recovery after a shock.'],['block trade','A very large order, often 10,000 shares or more, commonly handled off exchange.','A standard 100-share exchange lot only.','An index rebalancing formula.'],['off-exchange execution','A broker handles illiquid, tiny, or block trades outside the central order book to manage impact.','Every order is displayed centrally.','Only new shares may trade.'],['market impact cost','The adverse price movement caused by executing a trade, especially a large one.','A visible brokerage commission only.','The annual index management fee.'],['delay cost','Loss caused by completing a desired trade only after the price moves.','The quoted bid–ask spread itself.','A dividend foregone by the issuer.'],['opportunity cost of trading','Loss caused when an intended order is not executed before the expected price move.','A visible exchange fee.','The mid-market price.'],['OTC market','A decentralized quote-driven network of dealers trading from inventory or matching orders.','A centralized order book with one matching engine.','A market for IPO prospectuses only.']],[
['absolute bid–ask spread','Lowest ask minus highest bid.','Highest bid minus lowest ask.','Average price times volume.','bid-ask-spread-eq-03'],['percentage bid–ask spread','Absolute spread divided by the lowest ask price.','Absolute spread divided by total shares.','Highest bid divided by lowest ask.','bid-ask-spread-percent-eq-03'],['mid-market price','The average of the lowest ask and highest bid.','The lowest ask minus the highest bid.','The last trade volume.','mid-market-price-eq-03'],['VWAP','Sum of price times volume divided by total volume.','Simple average of prices regardless of volume.','Market float divided by daily volume.','vwap-eq-03'],['market float','Total shares outstanding minus restricted or unavailable shares.','All shares ever authorized.','Average shares traded each day.','market-float-eq-03'],['average daily volume','Total shares traded across the measurement days divided by the number of days.','Market float divided by price.','The largest single trade only.','average-daily-volume-eq-03'],['turnover ratio','Average daily volume divided by market float.','Market float divided by average daily volume.','Restricted shares divided by total shares.','turnover-ratio-eq-03'],['spread calculation','With bid 49.80 and ask 50.00, the absolute spread is 0.20.','The absolute spread is 99.80.','The absolute spread is 0.004.','bid-ask-spread-eq-03'],['percentage spread calculation','A 0.20 spread and 50.00 ask imply a 0.40% spread.','They imply a 4.00% spread.','They imply a 0.10% spread.','bid-ask-spread-percent-eq-03'],['midpoint calculation','A 49.80 bid and 50.00 ask imply a midpoint of 49.90.','The midpoint is 0.20.','The midpoint is 50.10.','mid-market-price-eq-03'],['float calculation','One billion shares less 200 million restricted shares gives 800 million float.','The float is 1.2 billion.','The float is 200 million.','market-float-eq-03'],['ADV calculation','Volumes of 1.2m, 1.5m, and 1.8m shares give ADV of 1.5m.','ADV is 4.5m.','ADV is 0.5m.','average-daily-volume-eq-03'],['turnover calculation','ADV of 2m and float of 800m imply daily turnover of 0.25%.','Daily turnover is 400%.','Daily turnover is 2.50%.','turnover-ratio-eq-03'],['market resiliency','The speed with which price converges to a stable market-clearing level after a shock.','The ability to avoid every shock.','The number of restricted shares.']],[
['broad-based index','A market-representative group commonly weighted by float-adjusted market capitalization.','One stock selected for high volume.','A list restricted to one broker’s clients.'],['composite index','A comprehensive index usually representing more than 90% of a selected market’s value.','A large-cap index only.','A multi-market index by definition.'],['large-cap index','An index focused on the largest issuers within a market universe.','An index of the least liquid firms only.','A portfolio with equal votes.'],['sector index','An index grouping issuers in the same industry for focused exposure and comparison.','An index spanning every industry and country.','An index based only on share price.'],['thematic index','An index selected around a cross-industry trend or screen such as infrastructure or ESG.','A mandatory capitalization tier.','An OTC dealer network.'],['market-cap weighting','Constituent weights rise with their relevant equity market values, often float adjusted.','Every constituent always has equal weight.','Weights depend only on nominal share price.'],['price weighting','Constituent influence depends on nominal share price rather than issuer size.','Weights use revenue and book value only.','Every constituent receives 2%.'],['equal weighting','Each constituent receives the same starting weight, requiring periodic rebalancing.','The largest company always dominates.','Only one company is included.'],['fundamental weighting','Weights use or adjust for measures such as earnings, revenue, dividends, book value, or quality scores.','Weights must ignore all statistical processes.','Weights depend solely on nominal price.'],['factor index','Constituents or weights reflect targeted drivers such as quality, value, or momentum.','It is always a composite of all securities.','It cannot reference financial ratios.'],['multi-market index','An index represents multiple national markets, regions, development groups, or the world.','It is confined to one issuer.','It measures only OTC trades.'],['benchmark matching','A global large-cap ESG portfolio should use a global large-cap ESG index.','A domestic small-cap index is always adequate.','The investor’s home country alone determines the benchmark.'],['index uses','Indexes measure market risk and return, benchmark portfolios, evaluate managers, and underlie products.','Indexes guarantee future returns.','Indexes eliminate currency exposure.']]];
const positions=Array.from({length:55},(_,i)=>i%3);let offset=0;const questions=[],cards=[];
for(let g=0;g<groups.length;g++){for(let j=0;j<groups[g].length;j++){const row=groups[g][j],i=offset+j,pos=positions[i],[concept,correct,w1,w2,formulaId]=row,choices=[w1,w2];choices.splice(pos,0,correct);const supplementary=j>=groups[g].length-3;questions.push({id:`eq-lm3-q-${String(i+1).padStart(3,'0')}`,lessonId,topicId,officialModuleId:moduleId,officialLearningOutcome:los[g],supplementary,difficulty:j%5===4?'hard':j%3===0?'medium':'easy',estimatedSeconds:formulaId?90:75,stem:`Which statement best describes ${concept}?`,choices,correctChoiceIndex:pos,explanation:`${correct} This is the interpretation supported by official 2027 Equity LM3.`,incorrectChoiceExplanations:choices.map((c,k)=>k===pos?`Correct: ${correct}`:`${c} conflicts with the LM3 definition, market role, or calculation.`),relatedFormulaIds:formulaId?[formulaId]:[],tags:['equity investments','LM3',`LOS ${g+1}`]});cards.push({id:`eq-lm3-fc-${String(i+1).padStart(3,'0')}`,lessonId,topicId,officialModuleId:moduleId,officialLearningOutcome:los[g],supplementary,front:`LM3: ${concept}?`,back:correct,tags:['equity investments','LM3',`LOS ${g+1}`]});}offset+=groups[g].length;}
const formulas=[
['bid-ask-spread-eq-03','Bid–ask spread','Spread = Lowest ask − Highest bid',{'Lowest ask':'Best price at which a seller offers shares','Highest bid':'Best price a buyer offers'},'Ask 100.10 less bid 99.90 gives 0.20.','Reversing bid and ask.'],
['bid-ask-spread-percent-eq-03','Percentage bid–ask spread','Spread (%) = (Lowest ask − Highest bid) / Lowest ask',{'Spread':'Absolute bid–ask spread','Lowest ask':'Best current offer price'},'A 0.20 spread divided by a 100.10 ask is 0.1998%.','Dividing by the bid or forgetting to convert to percent.'],
['mid-market-price-eq-03','Mid-market price','Midpoint = (Lowest ask + Highest bid) / 2',{'Lowest ask':'Best offer','Highest bid':'Best bid'},'Ask 100.10 and bid 99.90 give a midpoint of 100.00.','Subtracting rather than averaging.'],
['vwap-eq-03','Volume-weighted average price','VWAP = Σ(Price_i × Volume_i) / ΣVolume_i',{'Price_i':'Price of trade i','Volume_i':'Shares in trade i'},'Trades of 300 at 98.50, 750 at 100.00, and 200 at 99.75 give 124,500 / 1,250 = 99.60.','Taking an unweighted average of trade prices.'],
['market-float-eq-03','Market float','Market float = Total shares outstanding − Restricted or unavailable shares',{'Total shares outstanding':'All issued shares outstanding','Restricted shares':'Shares not freely available to trade'},'1,250m shares with 20% restricted produces 1,000m float.','Using total shares without removing restricted holdings.'],
['average-daily-volume-eq-03','Average daily volume','ADV = Σ(Daily shares traded_i) / n',{'Daily shares traded_i':'Volume on day i','n':'Number of measurement days'},'1.2m, 1.5m, and 1.8m over three days gives ADV of 1.5m.','Using total period volume without dividing by days.'],
['turnover-ratio-eq-03','Turnover ratio','Turnover ratio = Average daily volume / Market float',{'Average daily volume':'Average shares traded per business day','Market float':'Shares freely available to trade'},'ADV 1.5m divided by float 1,000m is 0.15% per day.','Dividing by total shares or inverting the ratio.']
].map(([id,name,expression,variables,workedExample,commonMistake])=>({id,name,expression,variables,workedExample,commonMistake,meaning:'Measures an LM3 trading or liquidity relationship using consistent share and price units.',intuition:'Use comparable units and identify the best bid/ask or freely tradable share base before calculating.',relatedLessonId:lessonId,officialModuleId:moduleId,relatedLearningOutcome:los[id.includes('float')||id.includes('volume')||id.includes('turnover')?2:1],tags:['equity investments','LM3','trading liquidity']}));
const lesson=`# Equity Issuance and Trading

Official 2027 Equity LM3 (PDF pp. 55–84; printed pp. 47–76) explains how equity reaches public investors, where it trades, how liquidity is measured, and how indexes organize market performance.

## Learning outcomes
${los.map((x,i)=>`${i+1}. ${x}.`).join('\n')}

## 1. Primary and secondary markets

Primary markets connect issuers and new public capital. IPOs, SPAC combinations, back-door listings, direct listings, and seasoned offerings differ in whether new shares are created, an underwriter is used, and existing holders sell. Secondary markets transfer issued shares and supply liquidity, observable prices, performance feedback, and data for valuation and portfolio analysis.

### Exhibit 1 — transaction classifier
| Transaction | Primary role | New shares? | Main result |
|---|---|---:|---|
| IPO | First public offering | Often | Capital and/or owner exit |
| Direct listing | Existing shares admitted to trading | Usually no | Liquidity for existing holders |
| SPAC/de-SPAC | Shell raises cash then acquires target | Varies | Private target becomes public |
| Seasoned offering | Additional offering after listing | Varies | Capital raise and/or holder sale |

### Worked example 1 — dilution
A listed firm has 100m shares and issues 20m new shares. An investor retaining 1m shares falls from 1.00% to 0.833%. A sale of 20m existing founder shares would not change the denominator or dilute the investor.

### Exhibit 2 — IPO timeline
Preparation and regulatory filing → prospectus review → investor education → price range and book building → allocation and issuance → secondary trading.

### Worked example 2 — underpricing
An IPO offered at 40 closes its first day at 48: the observable first-day increase is 20%. This measures pricing relative to the close, not unknowable intrinsic value or promised long-run performance.

### Exhibit 3 — market functions
| Primary | Secondary |
|---|---|
| Raise ownership capital | Liquidity and transfer |
| Transform ownership | Price discovery |
| Document and market offering | Performance feedback and data |

## 2. Trading venues and orders

An exchange is a centralized order-driven venue. Broker–dealers route client orders; a designated market maker supports orderly trading. Market orders prioritize execution, while limit orders control price but may not execute. Off-exchange trading is useful for very large, tiny, or illiquid orders. OTC markets are decentralized, quote-driven dealer networks with execution capacity but less transparency.

### Exhibit 4 — venue comparison
| Feature | Exchange | Off exchange | OTC |
|---|---|---|---|
| Structure | Central order matching | Broker-negotiated execution | Dealer quote network |
| Typical use | Standard listed-share trades | Blocks or unusual orders | Smaller/unlisted issuers |
| Transparency | Highest | Lower | Lower |
| Key trade-off | Standardization | Reduced impact | Execution likelihood versus price visibility |

### Exhibit 5 — order book anatomy
Buy limits form the bid side; sell limits form the offer side. Highest bid and lowest ask define the spread. Depth is order size near those prices; breadth is the dispersion of orders across nearby levels.

### Worked example 3 — spread and midpoint
Bid 99.90 and ask 100.10 give spread 0.20, percentage spread 0.20/100.10 = 0.1998%, and midpoint (99.90+100.10)/2 = 100.00.

### Worked example 4 — walking the book
A 500-share market buy fills 400 at 100.10 and 100 at 100.20. Weighted execution is (400×100.10+100×100.20)/500 = 100.12, 0.12 above midpoint.

### Exhibit 6 — trading costs
| Observable | Usually unobservable |
|---|---|
| Fees, commissions, quoted spread | Market impact, delay/slippage, opportunity cost |

### Worked example 5 — VWAP
Trades of 300 at 98.50, 750 at 100.00, and 200 at 99.75 total 124,500 price–share units over 1,250 shares, so VWAP is 99.60.

## 3. Liquidity

Liquidity combines cost and speed. Float excludes restricted shares; ADV averages shares traded; turnover compares ADV with float. Depth and breadth help absorb orders, while resiliency describes convergence toward a stable market-clearing price after a shock.

### Exhibit 7 — seven LM3 formulas
| Measure | Expression |
|---|---|
| Spread | Ask − Bid |
| Spread % | (Ask − Bid) / Ask |
| Midpoint | (Ask + Bid) / 2 |
| VWAP | Σ(Price×Volume) / ΣVolume |
| Float | Outstanding − restricted |
| ADV | Σ daily volume / days |
| Turnover | ADV / float |

### Worked example 6 — float and turnover
An issuer has 1.25bn shares, 20% restricted, and ADV of 1.5m. Float is 1.0bn; turnover is 1.5m/1.0bn = 0.15% daily.

### Exhibit 8 — qualitative liquidity
Depth = size near best prices. Breadth = orders across nearby prices. Resiliency = adjustment speed after a shock. None alone fully describes liquidity.

### Worked example 7 — liquidation constraint
A fund owns 300,000 shares, ADV is 1.5m, and policy caps sales at 8% of ADV daily. The daily cap is 120,000 shares; 300,000/120,000 = 2.5, so at least three trading days are required.

## 4. Equity indexes

Indexes measure risk and return, benchmark portfolios and managers, and underlie investment products. Broad indexes are commonly float-adjusted capitalization weighted. Composite indexes cover more than 90% of a selected market. Narrow indexes segment size or sector; thematic indexes apply a trend or screen; alternative methods include price, equal, and fundamental/factor weighting. Multi-market indexes span jurisdictions or development groups.

### Exhibit 9 — index scope
| Scope | Purpose |
|---|---|
| Composite | Comprehensive selected market |
| Large/mid/small cap | Company-size segment |
| Sector | Same-industry comparison/exposure |
| Theme | Cross-industry screen or trend |
| Multi-market | Countries, regions, development groups, or world |

### Exhibit 10 — weighting methods
| Method | Driver | Bias/trade-off |
|---|---|---|
| Market cap | Equity market value | Largest/appreciated firms dominate |
| Price | Nominal share price | Share splits affect weights absent adjustment |
| Equal | Same weight | Rebalancing and smaller-firm tilt |
| Fundamental/factor | Accounting or performance measures | Model and factor choices matter |

### Worked example 8 — benchmark fit
A global large-cap portfolio screened for ESG needs a global large-cap ESG benchmark. A domestic index misses geography; a composite index introduces smaller companies.

### Exhibit 11 — exam trap checklist
Primary does not mean IPO only. Direct listing is not dual listing. Off-exchange is not synonymous with OTC. Spread is observable; impact and opportunity costs are not. Turnover uses float, not total shares. A benchmark must match geography, size, and strategy.

## Revision summary and glossary
Primary market: issuer-facing capital/ownership transaction. Secondary market: trading of issued shares. Float: freely tradable shares. ADV: average shares traded per day. Depth: size near best quotes. Breadth: dispersion across nearby quotes. Resiliency: price recovery after shock. Composite index: over 90% of selected market value.
`;
await Promise.all(['questions','flashcards','formulas'].map(x=>mkdir(path.join(root,'src/data',x),{recursive:true})));await mkdir(path.join(root,'public/content/equity'),{recursive:true});await writeFile(path.join(root,`src/data/questions/${lessonId}.json`),JSON.stringify(questions,null,2)+'\n');await writeFile(path.join(root,`src/data/flashcards/${lessonId}.json`),JSON.stringify(cards,null,2)+'\n');await writeFile(path.join(root,`src/data/formulas/${lessonId}.json`),JSON.stringify(formulas,null,2)+'\n');await writeFile(path.join(root,'public/content/equity/03-equity-issuance-and-trading.md'),lesson);console.log({questions:questions.length,cards:cards.length,formulas:formulas.length,answers:[0,1,2].map(i=>questions.filter(q=>q.correctChoiceIndex===i).length),official:questions.filter(q=>!q.supplementary).length});
