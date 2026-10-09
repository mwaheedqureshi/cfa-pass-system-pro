export const creditRatings=['AAA','AA','A','BBB+','BBB','BBB-','BB+','BB','B','CCC','D','unrated'] as const;
export type CreditRating=typeof creditRatings[number];
export type MarketScenario={issuer:'sovereign'|'corporate'|'securitized';rating:CreditRating;remainingYears:number;sizeMillions:number;currency:'USD'|'EUR'|'other';coupon:'fixed'|'zero'|'floating';emerging:boolean;esgPassed:boolean;mandate:'liquidity'|'liabilities'|'opportunistic';stage:'primary'|'secondary';placement:'underwritten'|'best-efforts'|'private'|'shelf'|'reopening';profile:'aggregate'|'em-sovereign'|'sri-corporate';membership:'entry'|'retention'};
export const initialMarketScenario:MarketScenario={issuer:'corporate',rating:'BBB-',remainingYears:5,sizeMillions:300,currency:'USD',coupon:'fixed',emerging:false,esgPassed:true,mandate:'liabilities',stage:'primary',placement:'underwritten',profile:'aggregate',membership:'entry'};
const choices={issuer:['sovereign','corporate','securitized'],currency:['USD','EUR','other'],coupon:['fixed','zero','floating'],mandate:['liquidity','liabilities','opportunistic'],stage:['primary','secondary'],placement:['underwritten','best-efforts','private','shelf','reopening'],profile:['aggregate','em-sovereign','sri-corporate'],membership:['entry','retention']} as const;
export function navigateMarket(s:MarketScenario){
 for(const [key,values] of Object.entries(choices))if(!(values as readonly string[]).includes(s[key as keyof typeof choices]))throw new Error('Unknown '+key+'.');
 if(!creditRatings.includes(s.rating))throw new Error('Unknown credit rating.');
 for(const key of ['remainingYears','sizeMillions'] as const)if(!Number.isFinite(s[key])||s[key]<0)throw new Error('Enter a finite nonnegative '+key+'.');
 if(typeof s.emerging!=='boolean'||typeof s.esgPassed!=='boolean')throw new Error('Screen flags must be boolean.');
 const rank=creditRatings.indexOf(s.rating),investmentGrade=rank<=5;
 const credit=investmentGrade?'investment grade':s.rating==='unrated'?'unrated':s.rating==='D'?'default':'high yield';
 const maturity=s.remainingYears===0?'matured':s.remainingYears<=1?'short':s.remainingYears<=10?'intermediate':'long';
 const checks:{label:string;passed:boolean}[]=[];
 const check=(label:string,passed:boolean)=>checks.push({label,passed});
 check('Fixed or zero coupon',s.coupon!=='floating');
 if(s.profile==='em-sovereign'){
  check('Emerging-market sovereign',s.issuer==='sovereign'&&s.emerging);
  check('USD denomination',s.currency==='USD');
  check('Rated BBB+ or below; not default',rank>=3&&rank<=9);
  check('Face amount at least 500 million',s.sizeMillions>=500);
  check(s.membership==='entry'?'Entry: at least 2.5 years remaining':'Retention: at least 1 year remaining',s.remainingYears>=(s.membership==='entry'?2.5:1));
 }else{
  check('Investment-grade credit',investmentGrade);
  check(s.profile==='aggregate'?'USD or EUR denomination':'EUR denomination',s.profile==='aggregate'?s.currency!=='other':s.currency==='EUR');
  check('Face amount at least 300 million',s.sizeMillions>=300);
  check('At least 1 year remaining',s.remainingYears>=1);
  if(s.profile==='sri-corporate'){check('Corporate issuer',s.issuer==='corporate');check('Separate ESG and activity screens passed',s.esgPassed)}
 }
 const investor={liquidity:'Short instruments such as commercial paper commonly support near-term liquidity; check the actual mandate.',liabilities:'Coupon and principal timing can help align dated insurance or pension liabilities.',opportunistic:'Specialist hedge funds may accept high-yield or distressed recovery risk; this is a typical role, not a mandate guarantee.'}[s.mandate];
 const primary={underwritten:'An intermediary commits to placement under agreed terms.', 'best-efforts':'An agent attempts placement without guaranteeing full sale.',private:'Selected investors purchase the new debt.',shelf:'Updated documentation facilitates future offerings; documentation alone is not a sale.',reopening:'Additional principal is issued in an existing series and may be priced away from par.'}[s.placement];
 const process=s.stage==='secondary'?'Existing holders trade; proceeds normally go to the seller. Dealer OTC quotes are common: bid buys, offer sells. Electronic trading need not be an equity-style exchange.':'New debt raises issuer financing. '+primary;
 return{credit,maturity,checks,eligible:checks.every(c=>c.passed),investor,process};
}
