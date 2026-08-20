import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';

const root=process.cwd();
const lessonId='equity-02-equity-jurisdictions-classes-and-the-voting-process';
const topicId='equity-investments';
const moduleId='EQ-LM2';
const los1='describe differences in economic and voting rights and other characteristics among different jurisdictions and equity classes';
const los2='describe the voting process and roles of the issuer’s management, board, proxy advisors, asset managers, and asset owners in the process';

const q1=[
['An investor buys a foreign issuer’s shares in the issuer’s home exchange. This is:','direct foreign-equity investing',['a depositary-receipt investment','a dual-class recapitalization'],'Direct investing means transacting in the issuer’s domestic market and accepting its local market infrastructure.'],
['Which burden is most characteristic of direct foreign-share ownership?','Managing local accounts, settlement, taxes, trading hours, and currency flows',['Receiving a guaranteed exchange rate','Avoiding every foreign-market rule'],'Direct ownership requires the investor to navigate the foreign market’s operational and currency environment.'],
['A company lists the same shares on exchanges in two countries. This is best described as:','a dual listing',['a dual-class structure','an unsponsored depositary receipt'],'A dual listing concerns trading venues; dual class concerns different rights attached to share classes.'],
['A depositary receipt primarily gives an investor:','a locally traded proportional economic interest in deposited foreign shares',['direct title to every asset of the foreign issuer','protection from all currency risk'],'The receipt represents deposited foreign shares while trading under the local market’s conventions and currency.'],
['Why may a domestic investor prefer a depositary receipt to direct foreign-market access?','It can reduce operational frictions such as foreign accounts and trading-hour differences',['It eliminates the foreign company’s business risk','It guarantees identical closing prices at every moment'],'DRs simplify access but do not remove issuer risk, currency exposure, or every possible price difference.'],
['American Depositary Receipts are designed principally to:','facilitate US-market trading of non-US equity interests',['facilitate foreign-market trading of US Treasury securities','create a second voting class for US issuers'],'ADRs bring interests in non-US shares into US trading and settlement conventions.'],
['A sponsored DR differs from an unsponsored DR because the sponsored program:','involves the foreign issuer directly',['gives all voting rights to the depositary bank by definition','has no reporting obligations'],'Issuer involvement defines sponsorship and normally supports shareholder-equivalent rights and greater reporting.'],
['Who normally retains voting rights over the underlying shares in an unsponsored DR program?','The depositary bank',['The receipt investors','The foreign issuer’s customers'],'The bank acquires and deposits shares without issuer involvement, and receipt holders do not receive those votes.'],
['Compared with unsponsored DRs, sponsored DRs generally have:','greater reporting requirements and investor rights',['less issuer involvement','no right to dividends'],'Sponsored programs involve the issuer and generally extend underlying shareholder rights to receipt investors.'],
['A global depositary receipt is issued:','outside the issuer’s home country and outside the United States',['only in the issuer’s home market','only on a US exchange'],'GDRs provide cross-border access outside both the home country and US public exchanges.'],
['A foreign share is worth 90 units of domestic currency after conversion, and one DR represents one-third of a share. Ignoring frictions, the DR should be near:','30 domestic-currency units',['90 domestic-currency units','270 domestic-currency units'],'One receipt represents one-third of the converted share value, so the comparable value is 90 × 1/3 = 30.'],
['Why can a DR and its proportional underlying-share value differ temporarily?','Closing times, exchange-rate movements, liquidity, and market restrictions can impede alignment',['The receipt has no link to underlying shares','The ratio is legally irrelevant'],'Arbitrage links the instruments, but timing and market frictions can create temporary or persistent deviations.'],
['Which statement about DR currency exposure is most accurate?','Local-currency trading does not eliminate exposure to the foreign issuer and underlying currency',['Every DR permanently fixes its exchange rate','DR investors bear no cross-border risk'],'A local quote simplifies trading; the underlying foreign economic exposure remains.'],
['In a typical dual-class structure, founders can retain control by holding:','a class with more votes per share',['a class with no economic interest and no votes','the publicly traded one-vote class only'],'Superior-vote shares can preserve control even when founders own a minority of total economic interests.'],
['Two classes receive equal dividends and liquidation proceeds, but only Class B votes. They differ primarily in:','voting rights rather than economic rights',['credit seniority','maturity dates'],'The economic rights are equal, while the governance rights are unequal.'],
['A low-vote class receives a higher dividend than the ordinary class. This arrangement trades:','voting power for enhanced economic rights',['creditor priority for a maturity date','foreign exposure for domestic exposure'],'Classes may distribute voting and economic rights unevenly to meet issuer and investor preferences.'],
['Which investor concern is strongest when public shares carry one vote but insider shares carry ten votes?','A minority economic owner may maintain effective voting control',['Every dividend becomes contractually guaranteed','The issuer must delist from all exchanges'],'Disproportionate votes can separate control from economic ownership and weaken outside-shareholder influence.'],
['An institution bans companies with unequal voting classes. The policy most directly protects its ability to:','exercise meaningful governance influence',['avoid all share-price volatility','receive a fixed coupon'],'Equal-vote preferences concern stewardship and influence, not guaranteed cash returns.'],
['Which statement best separates dual listing from dual class?','Dual listing concerns markets; dual class concerns attached rights',['Both always create superior-vote founder shares','Both are types of depositary banks'],'Listing location and class rights are separate analytical dimensions.'],
['When comparing classes across jurisdictions, the safest approach is to:','inspect the actual economic, voting, listing, conversion, and legal terms',['assume every Class A share has superior votes','infer all rights from the class label alone'],'Class names and jurisdictional conventions vary, so the complete rights package controls.']
];

const q2=[
['Which matter is most commonly put forward by issuer management for a shareholder vote?','Election of directors or ratification of an auditor',['Daily product pricing','Routine employee scheduling'],'Management proposals cover governance matters requiring approval, not ordinary daily operations.'],
['A shareholder proposal is best described as:','an investor recommendation or request that the company or board take specified action',['a guaranteed binding operational command','a vote count certified by a proxy advisor'],'Shareholders can place eligible matters before investors; such proposals are typically non-binding.'],
['What is the board’s central role in voting materials?','Overseeing proposals and giving recommendations with rationales',['Casting every beneficial owner’s vote','Serving as the securities depository'],'The board helps frame the agenda and explains its position; investors retain their voting decisions.'],
['A proxy statement normally includes:','management and shareholder proposals, meeting details, recommendations, and rationales',['only the final vote total','only the names of beneficial owners who sold'],'It equips eligible shareholders to analyze the agenda and vote by the stated deadlines.'],
['A broker holds certificates in its name for a client. The client is the:','beneficial owner',['tabulator','proxy advisor'],'The custodian or broker may be registered, while the client holds the underlying economic ownership.'],
['Who is generally eligible to vote when ownership changes after the record date?','The owner identified through records as of the record date',['Only whoever owns the shares on meeting day','The exchange that executed the later trade'],'Eligibility is fixed at the cutoff, so a later sale does not transfer that meeting’s vote.'],
['Why is the record date set well before the shareholder meeting?','To identify eligible holders and allow time to distribute and analyze materials',['To guarantee proposals will pass','To suspend all share trading'],'The voting chain needs time for ownership confirmation, communication, decisions, and tabulation.'],
['Compared with an in-person vote, a proxy vote is usually due:','earlier, so it can be processed and tabulated',['after the meeting closes','without any eligibility check'],'Advance voting must enter the chain before meeting-day tabulation.'],
['What does a custodian contribute to the voting chain?','Ownership records, safekeeping, communications, and transmission of instructions',['Independent recommendations on every proposal by definition','The issuer’s final board recommendation'],'Custodians connect registered holdings with beneficial owners and relay materials and instructions.'],
['What is the securities depository’s relevant voting role?','Supporting ownership identification and the chain of registered positions',['Writing shareholder proposals','Selecting the issuer’s chief executive'],'Depository records help connect registered ownership through intermediaries to eligible beneficial owners.'],
['A proxy advisor primarily helps institutional investors by:','researching proposals, benchmarking governance, and making recommendations',['legally casting all votes without client policy','certifying the issuer’s financial statements'],'Proxy advisors analyze and recommend; the investor or authorized manager remains responsible for the vote.'],
['Who typically counts and certifies votes for the meeting?','A tabulator or registrar',['A proxy advisor','Every asset owner independently'],'Tabulation is distinct from research, recommendation, custody, and investment management.'],
['An asset owner delegates voting to an asset manager. The manager should vote:','under the mandate and stewardship policy agreed with the owner',['solely according to issuer management','without considering value or risk'],'Delegation transfers execution, not the need to follow the owner’s mandate and fiduciary framework.'],
['Why do diversified institutional portfolios often use proxy advisors?','The scale of issuers, proposals, and jurisdictions creates a large research burden',['They eliminate the need for investor judgment','They guarantee every proposal increases value'],'Advisors add research capacity and consistency; institutions still own the decision framework.'],
['Which proposal is least appropriate for shareholder intervention absent a material value or risk effect?','One directing routine day-to-day operations',['Election of directors','Ratification of an independent auditor'],'Voting should support oversight and value protection without casually replacing management’s operating role.'],
['A shareholder proposal fails but receives substantial support. What may reasonably follow?','The issuer may address the concern to show responsiveness and protect reputation',['The proposal automatically becomes binding law','All directors are immediately removed'],'Significant support can influence issuer action even though shareholder proposals are usually non-binding.'],
['The primary economic purpose of an effective voting process is to:','help the board protect and enhance investor capital through accountable oversight',['protect management from every challenge','ensure every social proposal passes'],'Voting is a governance mechanism aimed at value creation and risk oversight, not a guaranteed policy outcome.'],
['Electronic confirmation that a vote was received and counted chiefly improves:','transparency and confidence across the voting chain',['the shareholder’s dividend priority','the issuer’s share-class ratio'],'Confirmation reduces uncertainty about whether intermediated votes reached and entered the final count.'],
['An asset owner publicly explains a vote against the board. This most directly demonstrates:','stewardship through an accountable voting policy',['direct management of daily operations','depositary-receipt sponsorship'],'Voting and rationale disclosure show how the owner exercises governance responsibilities.'],
['Which sequence best represents an intermediated proxy vote?','Issuer materials → depository/custodian → beneficial owner or manager → voting service → tabulator',['Proxy advisor → issuer → foreign exchange → auditor','Board → customer → depositary receipt → regulator'],'The chain distributes materials to eligible owners, returns instructions through services, and delivers votes for counting.']
];

const positions=Array.from({length:40},(_,i)=>i%3);
function makeQuestion(row,i,los){const[stem,correct,wrong,explanation]=row;const pos=positions[i];const choices=[...wrong];choices.splice(pos,0,correct);return{id:`eq-lm2-q-${String(i+1).padStart(3,'0')}`,lessonId,topicId,officialModuleId:moduleId,officialLearningOutcome:los,supplementary:(i>=16&&i<20)||(i>=36),difficulty:i%5===4?'hard':i%3===0?'medium':'easy',estimatedSeconds:i%5===4?90:75,stem,choices,correctChoiceIndex:pos,explanation,incorrectChoiceExplanations:choices.map((choice,index)=>index===pos?`Correct: ${explanation}`:`${choice} does not match the rights, market structure, or voting role described in the scenario.`),relatedFormulaIds:[],tags:['equity investments','LM2',los===los1?'LOS 1':'LOS 2']};}
const questions=[...q1.map((r,i)=>makeQuestion(r,i,los1)),...q2.map((r,i)=>makeQuestion(r,i+20,los2))];

const c1=[
['What is direct foreign-equity investing?','Buying or selling a foreign issuer’s shares in the issuer’s domestic market.'],['What operational burdens accompany direct foreign investing?','Local accounts, settlement, taxes, rules, trading hours, language, disclosure, liquidity, and currency flows.'],['What is a dual listing?','The same shares are listed and traded in two or more markets.'],['What is a depositary receipt?','A locally traded receipt representing a proportional economic interest in deposited foreign shares.'],['Why use a depositary receipt?','To obtain foreign-equity exposure with fewer direct-market access and operational frictions.'],['What is an ADR?','A receipt facilitating US-market trading of an interest in non-US shares.'],['What is an EDR?','A receipt for non-European shares traded in European markets, commonly in euros.'],['What is a GDR?','A depositary receipt issued outside the company’s home country and outside the United States.'],['What makes a DR sponsored?','The foreign issuer participates directly in establishing the receipt program.'],['Who votes underlying shares in an unsponsored DR?','The depositary bank, rather than investors in the receipts.'],['Which DR type normally has greater reporting requirements?','A sponsored DR.'],['Does a locally quoted DR eliminate currency exposure?','No. It retains economic exposure to the foreign shares and relevant exchange rates.'],['What links a DR price to its underlying share?','The receipt-to-share ratio, converted underlying price, and arbitrage subject to market frictions.'],['What can disrupt DR price alignment?','Different closing times, exchange-rate changes, illiquidity, capital restrictions, sanctions, or suspension.'],['What is a dual-class structure?','Two share classes with different economic rights, voting rights, or both.'],['How can founders retain control with minority economic ownership?','By holding a class with disproportionately high votes per share.'],['Can classes have equal economic rights but unequal votes?','Yes. Dividend and liquidation rights may match even when voting rights differ.'],['Can lower voting power be paired with stronger economic rights?','Yes. A low-vote class may receive a dividend enhancement or price concession.'],['Main outside-investor risk of superior-vote insider shares?','Control may remain with insiders despite their smaller economic stake.'],['Best way to compare share classes across jurisdictions?','Read the actual economic, voting, listing, conversion, and legal terms rather than relying on labels.']
];
const c2=[
['What are management proposals?','Issuer-sponsored matters such as director elections, compensation resolutions, dividends, or auditor ratification.'],['What is a shareholder proposal?','An eligible investor recommendation or request that the company or board take specified action.'],['Are shareholder proposals usually binding?','No. They are typically advisory, though strong support can still influence the issuer.'],['What belongs in a proxy statement?','Meeting agenda, proposals, deadlines, background, board recommendations, and supporting rationales.'],['Registered holder versus beneficial owner?','The registered holder appears in records; the beneficial owner has the underlying economic ownership.'],['What is the record date?','The cutoff used to determine who is eligible to vote at a shareholder meeting.'],['Can a buyer after the record date vote at that meeting?','Generally no; eligibility was fixed at the record date.'],['Why are proxy votes due early?','Intermediaries and voting services need time to transmit and tabulate them before the meeting.'],['What does a custodian do in voting?','Maintains holdings, receives materials, identifies clients, and transmits voting instructions.'],['What does a securities depository contribute?','Central ownership records that support identification through the intermediary chain.'],['What does a proxy advisor do?','Researches proposals, benchmarks governance, recommends votes, and may support recordkeeping.'],['Does a proxy advisor own the voting decision?','No. The asset owner or authorized asset manager applies its own mandate and policy.'],['Who counts shareholder votes?','A tabulator or registrar.'],['What is an asset owner’s role?','Set stewardship objectives and voting policy, then vote or delegate within that mandate.'],['What is an asset manager’s voting role?','Analyze and cast delegated votes consistently with client mandates and fiduciary duties.'],['Why use proxy advisors?','Large global portfolios create more proposal research than internal teams can efficiently perform alone.'],['When may a proposal touching daily operations merit support?','When it can materially enhance firm value or mitigate a material risk that has not been addressed.'],['Why can a failed proposal matter?','Substantial support may create reputational and responsiveness pressure on the issuer.'],['What is voting stewardship?','Using governance rights deliberately to protect and enhance investor capital.'],['Core voting-chain sequence?','Issuer materials move through depositories and custodians to owners; instructions return through voting services to tabulators.']
];
function makeCard(row,i,los){return{id:`eq-lm2-fc-${String(i+1).padStart(3,'0')}`,lessonId,topicId,officialModuleId:moduleId,officialLearningOutcome:los,supplementary:(i>=16&&i<20)||(i>=36),front:row[0],back:row[1],tags:['equity investments','LM2',los===los1?'LOS 1':'LOS 2']};}
const cards=[...c1.map((r,i)=>makeCard(r,i,los1)),...c2.map((r,i)=>makeCard(r,i+20,los2))];

const lesson=`# Equity Jurisdictions, Classes, and the Voting Process

This lesson covers official 2027 Equity LM2 (PDF pp. 35–54; printed pp. 27–46). It uses only the official 2027 module and original teaching prose, scenarios, and exhibits.

## Learning outcomes

1. ${los1}.
2. ${los2}.

## 1. Cross-border routes into equity

An investor can buy foreign shares directly in the issuer’s home market or indirectly through a depositary receipt (DR). Direct ownership provides the home-market share itself but requires local accounts, settlement, tax handling, trading-hour coordination, and currency transactions. A DR trades under a host market’s conventions and represents a proportional interest in foreign shares deposited with a bank.

### Exhibit 1 — access-route comparison

| Route | Security traded | Main convenience | Risks that remain |
|---|---|---|---|
| Direct foreign purchase | Home-market share | Direct ownership | Local operations, currency, disclosure, liquidity |
| Depositary receipt | Host-market receipt | Domestic trading and settlement conventions | Issuer, currency, ratio, liquidity, political and market restrictions |
| Dual listing | Same shares in multiple markets | Broader venue access | Multiple-market rules and price alignment |

### Worked example 1 — direct or indirect

Mara can open a foreign cash and custody account and trade during the issuer’s local hours, or buy a DR through her existing domestic account. The DR reduces operational friction; it does not remove the issuer’s business risk or foreign-currency economics.

### Exhibit 2 — DR family

| Receipt | Market idea |
|---|---|
| ADR | Non-US equity interest traded in the United States |
| EDR | Non-European equity interest traded in European markets |
| GDR | Issued outside both the home country and the United States |
| Other domestic DR | A jurisdiction-specific program bringing foreign equity to local investors |

### Worked example 2 — ratio discipline

A converted foreign share value is 150 domestic-currency units. If five DRs represent one share, one DR corresponds to 30 units before frictions. State the direction in words first: **five receipts per share**, so each receipt represents one-fifth of a share. This is a proportional relationship, not a new LM2 formula.

### Sponsored and unsponsored programs

In a sponsored program, the issuer participates, receipt investors normally receive underlying shareholder rights, and reporting requirements are greater. In an unsponsored program, the depositary buys and holds shares without issuer participation; the bank retains the underlying votes.

### Exhibit 3 — sponsorship rights

| Feature | Sponsored | Unsponsored |
|---|---|---|
| Issuer involvement | Direct | None |
| Voting rights | Normally passed to receipt investors | Retained by depositary bank |
| Dividends/economic interest | Passed through under program terms | Economic interest represented by receipt |
| Reporting | Generally greater | Generally lower |

### Worked example 3 — the voting trap

An endowment wants foreign exposure and insists on exercising votes. Between otherwise similar programs, a sponsored DR fits; an unsponsored receipt leaves the underlying vote with the depositary.

### Exhibit 4 — price-alignment checklist

1. Translate the receipt-to-share ratio into a per-receipt share interest.
2. Convert the underlying share into the receipt’s trading currency.
3. Compare equivalent interests.
4. Investigate closing times, exchange-rate movement, liquidity, restrictions, or suspension before calling a gap mispricing.

### Worked example 4 — closing-time difference

A home exchange closes before the DR market. New information and a currency move occur afterward. The DR closes above the earlier converted home-share price. The difference need not imply a free profit because the observations are not simultaneous.

## 2. Dual listings and dual classes

A **dual listing** places the same shares on multiple markets. A **dual-class structure** creates classes with unequal economic rights, voting rights, or both. Labels such as Class A and Class B do not reliably identify the superior-vote class; actual terms control.

### Exhibit 5 — listing versus class

| Question | Dual listing | Dual class |
|---|---|---|
| What differs? | Trading venue | Rights attached to classes |
| Main purpose | Broaden market access | Allocate control and economics |
| Does it imply unequal votes? | No | Often, but terms vary |

### Worked example 5 — control without majority economics

Founders hold 8 million shares with ten votes each; public investors hold 40 million shares with one vote each. Founders own one-sixth of the economic interest but control two-thirds of the votes. The separation of control from economics is the analytical issue.

### Exhibit 6 — rights combinations

| Economic rights | Voting rights | Possible interpretation |
|---|---|---|
| Equal | Unequal | Same distributions, different influence |
| Unequal | Unequal | A class may trade votes for economic preference |
| Equal | Equal | Proportional ownership model |

### Worked example 6 — low vote, higher distribution

Class L receives one-tenth of an ordinary vote but a modest dividend enhancement. An investor focused on stewardship may reject it; an investor prioritizing distributions may accept the trade-off. Neither choice is universally superior.

## 3. The shareholder voting process

Management and the board prepare issuer proposals and consider eligible shareholder proposals. Meeting materials explain the agenda, deadlines, background, board recommendations, and rationales. The record date determines eligibility. Because securities are often registered through intermediaries, materials and instructions travel through a chain before a tabulator or registrar counts the votes.

### Exhibit 7 — voting chain

\`\`\`
Issuer and board → depository → custodian → beneficial owner / asset manager
                                             ↓ research from proxy advisor
Tabulator / registrar ← voting service ← voting instruction
\`\`\`

### Worked example 7 — record date

Nia is the beneficial owner on the record date, then sells before the meeting. The buyer has the economics from the purchase date, but Nia remains eligible for this meeting’s vote because eligibility was already fixed.

### Exhibit 8 — participant responsibilities

| Participant | Primary voting responsibility |
|---|---|
| Management and board | Prepare proposals, materials, recommendations, and rationales |
| Depository and custodian | Maintain the ownership chain and transmit materials/instructions |
| Proxy advisor | Research, benchmark, and recommend |
| Asset owner | Set stewardship policy and retain or delegate authority |
| Asset manager | Apply the mandate and cast delegated votes |
| Voting service | Carry instructions through the operational chain |
| Tabulator/registrar | Count and certify results |

### Worked example 8 — advice is not authority

A proxy advisor recommends support, but an asset owner’s disclosed policy rejects the proposal because it would direct routine operations without a material value or risk benefit. The manager follows the owner’s mandate. Research informs the decision; it does not replace accountable ownership.

## 4. Stewardship and proposal judgment

Voting should help boards protect and enhance investor capital. Shareholder proposals are usually non-binding, yet strong support can prompt action because boards consider reputation and responsiveness. A proposal that intrudes into daily management needs a credible material connection to value enhancement or risk mitigation.

Use the **Jurisdiction, Class, and Voting Explorer** below to follow listing, class-rights, sponsorship, and proxy-chain scenarios without treating jurisdictional conventions as universal rules.

## Formula decision

LM2 introduces no production formula. DR ratios and voting-control examples are proportional reasoning. Currency conversion mechanics remain owned by verified, frozen Economics content, and detailed issuance and trading metrics belong to Equity LM3.
`;

await mkdir(path.join(root,'src/data/questions'),{recursive:true});
await mkdir(path.join(root,'src/data/flashcards'),{recursive:true});
await mkdir(path.join(root,'public/content/equity'),{recursive:true});
await writeFile(path.join(root,'src/data/questions/equity-02-equity-jurisdictions-classes-and-the-voting-process.json'),JSON.stringify(questions,null,2)+'\n','utf8');
await writeFile(path.join(root,'src/data/flashcards/equity-02-equity-jurisdictions-classes-and-the-voting-process.json'),JSON.stringify(cards,null,2)+'\n','utf8');
await writeFile(path.join(root,'public/content/equity/02-equity-jurisdictions-classes-and-the-voting-process.md'),lesson,'utf8');
console.log(JSON.stringify({questions:questions.length,cards:cards.length,answers:[0,1,2].map(x=>questions.filter(q=>q.correctChoiceIndex===x).length),los:[los1,los2].map(x=>questions.filter(q=>q.officialLearningOutcome===x).length),official:questions.filter(q=>!q.supplementary).length,supplementary:questions.filter(q=>q.supplementary).length}));
