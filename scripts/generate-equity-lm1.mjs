import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';

const root=process.cwd();
const lessonId='equity-01-equity-instrument-features';
const topicId='equity-investments';
const moduleId='EQ-LM1';
const los1='describe basic features and types of equity instruments';
const los2='contrast features of publicly listed versus private equity securities';

const q1=[
['Which feature most fundamentally distinguishes an equity instrument from a debt instrument?','It represents an ownership interest with a residual claim',['It promises repayment on a fixed maturity date','It always requires a fixed cash distribution'],'Ownership, not a contractual repayment schedule, defines equity. Equity holders receive the residual after senior claims.'],
['In liquidation, common shareholders generally receive assets:','after all senior creditor and preferred claims are satisfied',['before secured creditors','in equal priority with every creditor'],'Common equity is the residual claim and therefore ranks behind contractual and preferred claims.'],
['Which right is most commonly associated with common shares?','A vote on directors and specified major corporate matters',['A guaranteed annual dividend','A contractual maturity value'],'Common shares commonly carry voting rights, while dividends are discretionary and the shares usually have no maturity.'],
['A company has a profitable year but declares no common dividend. Which statement is most accurate?','Common dividends are generally discretionary',['The company has automatically defaulted','Common shareholders become secured creditors'],'Profit does not create a contractual common-dividend obligation; the board retains discretion subject to applicable rules.'],
['Compared with common shares, preferred shares most commonly have:','priority for specified dividends and liquidation proceeds',['unlimited upside participation by definition','greater voting control in ordinary circumstances'],'Preferred equity normally sacrifices some common-equity participation or voting features for priority over common equity.'],
['A preferred dividend omitted this year must be paid before future common dividends because the shares are:','cumulative preferred',['participating preferred','convertible preferred'],'Cumulative preferred shares accumulate unpaid dividends that must be cleared before common dividends.'],
['Which preferred-share feature allows an investor to exchange the security for common shares under stated terms?','Convertibility',['Callability','Cumulative status'],'A conversion provision gives the holder a route into common equity; callability instead benefits the issuer.'],
['Participating preferred shares are best described as shares that may:','receive an additional distribution when specified performance conditions are met',['force liquidation whenever a dividend is missed','mature automatically at par each year'],'Participation can add distributions beyond the stated preferred amount when contractual conditions are satisfied.'],
['Callable preferred shares give which party the relevant option?','The issuer',['The shareholder only','The senior lender'],'A call provision permits the issuer to redeem under stated terms; it is not a holder put.'],
['What is the ordinary maximum loss for a shareholder protected by limited liability?','The amount invested in the shares',['All personal wealth regardless of circumstances','Only one year of dividends'],'Limited liability generally caps ordinary shareholder exposure at invested capital, although the investment itself can become worthless.'],
['A shareholder owns 5% of a corporation. Which statement is most accurate?','The shareholder owns an equity interest, not direct title to 5% of each company asset',['The shareholder personally owns 5% of every machine','The shareholder owes 5% of each corporate debt'],'The corporation owns its assets and owes its obligations; shares represent an ownership claim on the entity.'],
['Why can common equity have substantial upside despite ranking last in liquidation?','Its residual claim can benefit without a contractual cap when enterprise value rises',['It receives interest before creditors','It has a fixed redemption price'],'After fixed senior claims, increases in company value accrue to the residual common claim.'],
['Which statement about equity maturity is most accurate?','Common equity ordinarily has no contractual maturity date',['Every common share matures after one year','Preferred and common shares must share a maturity date'],'Equity normally represents ownership for an indefinite life, unlike debt with a contractual maturity.'],
['An investor wants payment priority over common shareholders but accepts limited ordinary voting rights. The closest instrument is:','preferred equity',['common equity','senior secured debt only'],'Preferred equity commonly combines equity status with distribution and liquidation preference over common shares.'],
['Which event most directly dilutes an existing common shareholder’s proportional ownership?','The company issues additional common shares and the shareholder does not participate',['The company pays an equal dividend per share','One shareholder sells existing shares to another investor'],'New issuance enlarges the share count; a secondary transfer does not itself change total shares outstanding.'],
['Which statement correctly distinguishes an economic right from a voting right?','A claim on distributions is economic; electing directors is voting',['Both are contractual interest payments','Voting rights guarantee dividends'],'Economic rights concern value and distributions; voting rights concern participation in specified decisions.'],
['A non-cumulative preferred dividend is omitted. What is generally true?','The missed amount does not accumulate as an arrearage',['It must compound until paid','It converts automatically into debt'],'Non-cumulative preferred dividends do not carry forward merely because they were omitted.'],
['Which security is most likely to benefit directly from unlimited residual gains after senior claims?','Common equity',['Straight non-participating preferred equity','A fixed creditor claim'],'Common equity owns the residual upside, whereas fixed senior claims are bounded by their terms.'],
['Why is preferred stock still classified as equity despite dividend priority?','It represents an ownership claim rather than a contractual creditor claim',['It always has more votes than common stock','It must mature at face value'],'Priority does not turn preferred ownership into debt; legal claim type and contractual terms control classification.'],
['A company’s articles specify several share features. What is the safest analytical approach?','Evaluate the bundle of economic, voting, conversion, and redemption rights',['Assume every preferred share is identical','Classify solely from the security’s label'],'Equity instruments vary by contractual terms, so the full rights package matters more than a generic label.']
];

const q2=[
['Compared with a publicly listed equity security, a private equity security is most likely to have:','lower liquidity and less observable pricing',['continuous exchange quotations','broader retail access'],'Private shares usually trade less often through negotiated transactions and therefore offer less price transparency.'],
['Which characteristic most directly supports public-share liquidity?','Access to an organized secondary market with many potential participants',['A prohibition on resale','Concentrated ownership by a few founders'],'A broad secondary market makes finding counterparties and observing transaction prices easier.'],
['Why do public companies generally provide more recurring disclosure than private companies?','Public-market access brings regulatory and listing obligations',['Public shareholders own corporate assets directly','Private companies are prohibited from sharing information'],'Public investor access is paired with more extensive registration, reporting, and transparency requirements.'],
['Ownership in a private company is most likely to be:','concentrated among fewer investors',['dispersed among millions of exchange participants by definition','continuously repriced on an exchange'],'Private ownership commonly involves founders, management, families, or a limited investor group.'],
['Which investor-access distinction is most accurate?','Public shares are generally accessible to a broader investor base',['Private shares must be offered to every retail investor','Public shares may be purchased only by company employees'],'Public markets broaden access; private offerings are often limited by eligibility and negotiated placement.'],
['A private-company investor expects to exit only through a negotiated sale several years later. This most directly illustrates:','illiquidity and a longer expected holding period',['continuous price discovery','guaranteed capital appreciation'],'The absence of an active public market can make exit timing uncertain and holding periods longer.'],
['Which statement best describes public price transparency?','Frequent market transactions provide observable price information',['The issuer fixes one permanent price','Every investor agrees on intrinsic value'],'Quoted and executed public-market prices are observable, even though investors may disagree about value.'],
['A private company may preserve more strategic confidentiality primarily because it:','faces less extensive public disclosure than a listed company',['has no investors requiring information','cannot prepare financial statements'],'Private issuers still communicate with stakeholders, but generally disclose less to the public.'],
['Which public-company advantage most directly supports raising large amounts of equity capital?','A broad potential investor base',['Guaranteed founder control','Elimination of compliance costs'],'Public access can reach more investors, while potentially diluting control and increasing compliance costs.'],
['Which trade-off is most typical when a company becomes publicly listed?','Greater liquidity and capital access in exchange for disclosure and scrutiny',['Less investor access and less price information','Guaranteed higher intrinsic value'],'Listing can improve financing access and liquidity but increases reporting, governance, and public-market demands.'],
['A founder values concentrated control and minimal public scrutiny more than share liquidity. Which ownership setting is more consistent?','Private ownership',['Widely dispersed public ownership','Mandatory exchange listing'],'Private ownership can retain concentrated control and confidentiality, at the cost of narrower financing and liquidity.'],
['Which statement about private-company information is appropriately qualified?','Publicly available information is usually less extensive, though investors may receive private information',['No information is ever available','Private companies have greater continuous public reporting than listed firms'],'Lower public disclosure does not mean an absence of information for owners, lenders, or prospective investors.'],
['A public share and a private share can both represent common equity. Their main difference concerns:','market access, transferability, disclosure, and ownership setting',['whether either represents ownership','whether either can lose value'],'Both can be ownership claims; public/private status changes the market and information environment.'],
['Why may valuing a private equity security be more difficult?','Comparable transactions and current quoted prices are less readily observable',['Private shares have no economic rights','Private issuers cannot earn profits'],'Infrequent negotiated trades provide fewer direct market observations for valuation.'],
['Which characteristic is more typical of public than private equity?','Dispersed ownership and observable market prices',['Negotiated transfers among a small group','Restrictions that reduce investor access'],'Public trading tends to broaden ownership and provide visible transaction prices.'],
['A restriction requires company approval before a shareholder can sell. The most direct effect is:','reduced transferability and liquidity',['a guaranteed dividend','automatic public listing'],'Transfer restrictions narrow the buyer pool and make exit more difficult.'],
['Which statement avoids overstating the public/private distinction?','Precise legal definitions vary, but exchange listing is a common practical distinction',['Every unlisted issuer has identical legal treatment worldwide','Every public company is government-owned'],'Jurisdictional rules differ, so the analysis should use the facts while recognizing the typical listing distinction.'],
['A listed company’s shares trade among investors. What does an ordinary secondary-market sale do?','Transfers an existing ownership claim without itself raising new capital for the issuer',['Creates a new corporate debt obligation','Automatically changes the shares into preferred stock'],'The sale changes the shareholder; it does not itself issue a new security. This distinction is stated only to explain liquidity, not LM3 mechanics.'],
['Why might a private investor require compensation for illiquidity, all else equal?','Exiting the position may be costly, delayed, or uncertain',['Private shares guarantee control','Private issuers have no residual claims'],'Illiquidity limits the ability to convert the investment to cash at an observable price.'],
['Which comparison is most accurate?','Public equity usually offers broader access and liquidity; private equity often offers concentrated ownership and less public disclosure',['Private equity always has higher returns','Public equity eliminates investment risk'],'The ownership settings create trade-offs, not guaranteed performance outcomes.']
];

const answerPositions=Array.from({length:40},(_,i)=>i===39?0:i%3);
function makeQuestion(row,i,los){
 const[stem,correct,wrong,explanation]=row; const pos=answerPositions[i]; const choices=[...wrong]; choices.splice(pos,0,correct);
 return {id:`eq-lm1-q-${String(i+1).padStart(3,'0')}`,lessonId,topicId,officialModuleId:moduleId,officialLearningOutcome:los,supplementary:(i<20?i>=16:i>=36),difficulty:i%5===4?'hard':i%3===0?'medium':'easy',estimatedSeconds:i%5===4?90:75,stem,choices,correctChoiceIndex:pos,explanation,incorrectChoiceExplanations:choices.map((choice,index)=>index===pos?`Correct: ${explanation}`:`${choice} conflicts with the defining characteristics in the scenario.`),relatedFormulaIds:[],tags:['equity investments','LM1',los===los1?'LOS 1':'LOS 2']};
}
const questions=[...q1.map((r,i)=>makeQuestion(r,i,los1)),...q2.map((r,i)=>makeQuestion(r,i+20,los2))];

const c1=[
['What does an equity instrument represent?','A fractional ownership interest in an issuer, with economic and sometimes voting rights.'],['What is a residual claim?','A claim on value remaining after all senior contractual claims have been satisfied.'],['Where does common equity rank in liquidation?','After creditors and preferred equity; common shareholders receive only the residual.'],['Are common dividends contractual obligations?','Generally no. Common dividends are discretionary distributions.'],['What is the defining economic advantage of common equity?','Residual upside can grow without a contractual cap when company value rises.'],['What is the ordinary voting role of common shareholders?','Electing directors and voting on specified major corporate matters.'],['What priority does preferred equity usually have?','Priority over common equity for specified dividends and liquidation proceeds.'],['What does cumulative preferred mean?','Omitted preferred dividends accumulate and must generally be paid before common dividends.'],['What does non-cumulative preferred mean?','An omitted dividend does not carry forward merely because it was missed.'],['What does participating preferred mean?','The holder may receive additional distributions beyond the stated preference under specified conditions.'],['What does convertible preferred mean?','The holder may exchange preferred shares for common shares under stated terms.'],['What does callable preferred mean?','The issuer may redeem the shares under stated terms.'],['What is limited liability?','Ordinary shareholder loss is generally limited to invested capital.'],['Does limited liability imply low investment risk?','No. The entire equity investment can still become worthless.'],['Do shareholders directly own corporate assets?','No. The company owns its assets; shareholders own shares in the company.'],['What is the normal maturity of common equity?','It ordinarily has no contractual maturity date.'],['What is dilution?','A reduction in an owner’s proportional interest when new shares are issued without proportional participation.'],['Economic right versus voting right?','Economic rights concern value and distributions; voting rights concern specified corporate decisions.'],['Why can preferred equity still be equity?','Its priority features do not replace ownership with a contractual creditor claim.'],['How should a hybrid-looking equity instrument be classified?','Evaluate its complete economic, voting, conversion, redemption, and priority terms.']
];
const c2=[
['Typical practical distinction between public and private equity?','Public shares are generally listed and publicly tradable; private shares are not.'],['Typical liquidity of public equity?','Higher, because an organized secondary market connects many potential buyers and sellers.'],['Typical liquidity of private equity?','Lower, because transfers are infrequent, negotiated, and may be restricted.'],['Why is public price transparency usually greater?','Quoted and executed market prices are repeatedly observable.'],['Why is private valuation often harder?','Current quoted prices and comparable transactions are less readily available.'],['Typical public-company ownership pattern?','A broader and often more dispersed investor base.'],['Typical private-company ownership pattern?','Fewer, more concentrated owners such as founders, families, management, or private investors.'],['Typical public disclosure level?','More extensive and recurring because of securities-law and listing obligations.'],['Does lower private disclosure mean no information?','No. Owners, lenders, and prospective investors may receive non-public information.'],['Which setting usually provides broader investor access?','Public equity. Private placements are often limited to eligible investors.'],['Which setting usually supports larger equity offerings?','Public markets, because they can reach a broader pool of capital.'],['Public-listing trade-off?','Greater liquidity and capital access versus greater disclosure, scrutiny, cost, and possible control dilution.'],['Private-ownership trade-off?','Concentrated control and confidentiality versus narrower capital access and lower liquidity.'],['Why can private holding periods be longer?','There may be no active market, so exit depends on a negotiated sale or later transaction.'],['What does a transfer restriction do?','Reduces the available buyer pool and therefore transferability and liquidity.'],['Can both public and private shares be common equity?','Yes. Public/private status describes market access and ownership setting, not whether the claim is equity.'],['Are public/private legal definitions identical globally?','No. Exact definitions vary, though exchange listing is a common practical distinction.'],['Does a secondary public-share sale fund the issuer?','No. It transfers an existing claim between investors; it does not itself issue new shares.'],['Why might illiquidity affect an investor’s required compensation?','Exit may be delayed, costly, or uncertain, increasing the burden of holding the investment.'],['Does public status guarantee higher returns or lower risk?','No. It changes liquidity, access, disclosure, and ownership characteristics—not performance guarantees.']
];
function makeCard(row,i,los){return{id:`eq-lm1-fc-${String(i+1).padStart(3,'0')}`,lessonId,topicId,officialModuleId:moduleId,officialLearningOutcome:los,supplementary:(i<20?i>=16:i>=36),front:row[0],back:row[1],tags:['equity investments','LM1',los===los1?'LOS 1':'LOS 2']}}
const cards=[...c1.map((r,i)=>makeCard(r,i,los1)),...c2.map((r,i)=>makeCard(r,i+20,los2))];

const lesson=`# Equity Instrument Features

Equity instruments represent ownership. That simple statement drives their priority, return potential, rights, and risks. This module distinguishes common and preferred equity, then contrasts the environment surrounding publicly listed and private equity securities. Detailed jurisdictional voting mechanics belong to LM2; issuance venues and trading systems belong to LM3.

## 1. The equity claim

An equity holder owns a fractional interest in an issuer. Unlike a lender, the shareholder normally has no contractual maturity value or fixed repayment date. The shareholder may receive economic rights, voting rights, and a claim on remaining assets after senior claims.

### Exhibit 1 — ownership and claims map

| Relationship | What the investor owns | What the investor does not directly own |
|---|---|---|
| Shareholder → company | Shares and their attached rights | A direct slice of every company asset |
| Company → assets | Legal title to operating assets | Shareholders’ personal assets |
| Company → creditors | Contractual obligations | A guaranteed distribution to common shareholders |

### Worked example 1 — ownership is not direct asset title

Mara owns 4% of Northline’s common shares. She does not personally own 4% of each factory or bank account. Northline owns those assets; Mara owns a residual equity interest in Northline. **Conclusion:** classify the legal claim before allocating assets.

### Residual priority

Creditors have contractual claims. Preferred shareholders commonly have priority over common shareholders for specified dividends and liquidation proceeds. Common shareholders receive the residual and therefore bear the greatest loss exposure, but also participate most directly in uncapped increases in company value.

### Exhibit 2 — simplified liquidation waterfall

\`\`\`
Available company value
  → secured and other creditor claims
  → preferred equity preference
  → common equity residual
\`\`\`

### Worked example 2 — residual gain and loss

An issuer has assets worth 140 and senior claims of 100. Common equity receives the residual 40. If asset value rises to 180 while senior claims remain 100, the residual rises to 80. If assets fall below 100, common receives nothing. **Exam takeaway:** residual priority creates both downside exposure and upside participation; this is a teaching relationship, not an LM1 production formula.

## 2. Common equity

Common shares ordinarily combine residual economic rights with votes to elect directors and decide specified major matters. Dividends are generally discretionary, and common shares ordinarily have no contractual maturity.

### Exhibit 3 — common-share feature card

| Dimension | Typical common-equity feature |
|---|---|
| Claim | Residual |
| Distribution | Discretionary dividend |
| Voting | Usually present |
| Maturity | Ordinarily none |
| Upside | Residual and generally uncapped |
| Maximum ordinary loss | Invested capital under limited liability |

### Worked example 3 — profit does not guarantee a dividend

Orion earns a profit but retains cash for expansion and declares no common dividend. Common shareholders have not experienced a debt default because no fixed dividend was promised. **Conclusion:** distinguish discretionary ownership distributions from contractual creditor payments.

### Limited liability and dilution

Limited liability generally caps a shareholder’s ordinary exposure at invested capital; it does not prevent the shares from becoming worthless. When an issuer creates additional common shares, an owner who does not participate may suffer dilution of proportional ownership. A sale of existing shares between investors does not itself increase shares outstanding.

### Exhibit 4 — liability versus investment risk

| Statement | Correct interpretation |
|---|---|
| “Liability is limited” | Personal exposure is generally capped |
| “The investment is safe” | False; equity value can fall to zero |
| “A new issue occurs” | Non-participating owners may be diluted |
| “An existing share changes owners” | Total shares are unchanged |

### Worked example 4 — dilution without a cash loss today

Lea owns 100 of 1,000 shares, or 10%. The company issues 250 new shares to other investors. Lea still owns 100 shares, but now owns 8%. Her proportional interest falls even though she did not sell. **Exam takeaway:** dilution concerns proportion, not an automatic immediate loss of company value.

## 3. Preferred equity

Preferred shares are equity claims with contractual features that usually grant priority over common equity. They commonly have limited ordinary voting rights and more bounded participation than common shares. Exact terms control.

### Exhibit 5 — common versus preferred

| Feature | Common | Preferred |
|---|---|---|
| Liquidation rank | Residual | Ahead of common, behind creditors |
| Dividend | Discretionary | Stated preference, subject to terms |
| Ordinary voting | Commonly present | Commonly limited |
| Upside | Broad residual participation | Usually more limited |
| Term variations | Share classes | Cumulative, participating, convertible, callable |

### Exhibit 6 — preferred feature decision map

| Feature | Question to ask | Investor implication |
|---|---|---|
| Cumulative | Do missed dividends carry forward? | Arrears precede common dividends |
| Participating | Can distributions exceed the preference? | Conditional extra upside |
| Convertible | Can the holder exchange into common? | Route to common-equity participation |
| Callable | Can the issuer redeem? | Issuer controls redemption under stated terms |

### Worked example 5 — cumulative versus non-cumulative

Two issuers omit a preferred dividend. Aster’s shares are cumulative; Birch’s are non-cumulative. Aster must generally clear the arrearage before paying common dividends, while Birch’s missed amount does not accumulate merely because it was omitted. **Conclusion:** one adjective can change the cash-flow priority materially.

### Worked example 6 — label versus rights bundle

A security is called “preferred,” carries a fixed preference, is convertible into common, and can be called by the issuer. Treating it as a generic fixed claim would miss both conversion upside and call risk. **Exam takeaway:** evaluate the complete rights bundle rather than relying on the label.

### Exhibit 7 — instrument classification checklist

1. Is the claim ownership or contractual debt?
2. Where does it rank?
3. Are distributions discretionary, stated, cumulative, or participating?
4. Are votes ordinary, conditional, or absent?
5. Is conversion or issuer redemption possible?
6. Is there a maturity, or is the life indefinite?

## 4. Publicly listed and private equity

Both settings can contain common or preferred equity. The distinction concerns market access, transferability, information, ownership concentration, and investor reach. Exchange listing is the typical practical distinction, although exact legal definitions vary by jurisdiction.

### Exhibit 8 — public versus private comparison

| Dimension | Publicly listed equity | Private equity security |
|---|---|---|
| Investor access | Broad potential base | Often limited or negotiated |
| Ownership | Often dispersed | Often concentrated |
| Liquidity | Generally higher | Generally lower |
| Price information | Observable quotations and trades | Infrequent negotiated observations |
| Disclosure | Extensive and recurring | Less extensive publicly |
| Capital access | Broader public markets | Narrower private sources |
| Holding period | Easier exit is possible | Often longer and uncertain |

### Liquidity, transparency, and accessibility

An organized public market connects more potential counterparties and repeatedly reveals transaction prices. Private transfers may be restricted and negotiated, so exit is harder and valuation observations are sparse. Less public disclosure does not mean no information: owners, lenders, and prospective investors can receive private information.

### Exhibit 9 — liquidity chain

\`\`\`
Broader access → more potential counterparties → more frequent trades
→ more observable prices → generally greater liquidity
\`\`\`

This chain describes tendencies, not guarantees for every security.

### Worked example 7 — two ownership settings

PublicCo has exchange quotations, thousands of potential investors, and recurring public filings. PrivateCo has six owners, transfer approval requirements, and negotiated valuations. Both issue common equity, but PublicCo offers broader access and price transparency; PrivateCo retains concentrated ownership and greater confidentiality.

### Exhibit 10 — public/private trade-off matrix

| Objective | Setting that more commonly supports it | Cost or limitation |
|---|---|---|
| Broad capital reach | Public | Disclosure, scrutiny, and compliance |
| Observable price and easier exit | Public | Exposure to market volatility |
| Concentrated control | Private | Narrower financing base |
| Strategic confidentiality | Private | Less information for outside investors |

### Worked example 8 — choosing the relevant trade-off

A founder wants rapid expansion capital and liquidity for early owners but fears control dilution and recurring disclosure. Public listing supports the first objectives while creating the stated costs. Remaining private supports control and confidentiality but may constrain capital and exit. **Conclusion:** public versus private is a trade-off, not a ranking of investment quality.

### Exhibit 11 — exam trap filter

| Overstatement | Better conclusion |
|---|---|
| Public equity is always liquid | It is generally more liquid |
| Private companies disclose nothing | Publicly available disclosure is usually lower |
| Preferred equity is debt | It remains ownership unless the legal claim is debt |
| Limited liability means low risk | The full investment remains at risk |
| Public status guarantees performance | It changes market characteristics, not returns |

## 5. Integrated review

Use the **Equity Instrument Feature Comparator** below to test how claim type and public/private ownership setting jointly affect priority, distributions, voting characteristics, liquidity, access, disclosure, and investor implications.

Start every question with the claim: common or preferred, priority and attached rights. Then identify the ownership setting: public or private, with its implications for access, liquidity, information, and control. Do not import LM2’s voting-process participants or LM3’s detailed issuance and venue mechanics.

## Formula decision

LM1 introduces no production formula. Numerical residual and dilution examples organize reasoning only. Valuation, return, market-capitalization, and trading metrics belong to later modules or existing canonical topics.
`;

await mkdir(path.join(root,'src/data/questions'),{recursive:true});
await mkdir(path.join(root,'src/data/flashcards'),{recursive:true});
await mkdir(path.join(root,'public/content/equity'),{recursive:true});
await writeFile(path.join(root,'src/data/questions/equity-01-equity-instrument-features.json'),JSON.stringify(questions,null,2)+'\n','utf8');
await writeFile(path.join(root,'src/data/flashcards/equity-01-equity-instrument-features.json'),JSON.stringify(cards,null,2)+'\n','utf8');
await writeFile(path.join(root,'public/content/equity/01-equity-instrument-features.md'),lesson,'utf8');
console.log(JSON.stringify({questions:questions.length,cards:cards.length,answers:[0,1,2].map(x=>questions.filter(q=>q.correctChoiceIndex===x).length),los:[los1,los2].map(x=>questions.filter(q=>q.officialLearningOutcome===x).length),official:questions.filter(q=>!q.supplementary).length,supplementary:questions.filter(q=>q.supplementary).length}));
