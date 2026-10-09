export type CashFlowRow={period:number;opening:number;interest:number;principal:number;balloon:number;payment:number;closing:number};
const finite=(value:number,label:string)=>{if(!Number.isFinite(value))throw new Error(`${label} must be finite.`)};
const positive=(value:number,label:string)=>{finite(value,label);if(value<=0)throw new Error(`${label} must be positive.`)};
const periods=(count:number)=>{if(!Number.isInteger(count)||count<1||count>600)throw new Error('Periods must be an integer from 1 to 600.')};
const frequency=(count:number)=>{if(![1,2,4,12].includes(count))throw new Error('Frequency must be 1, 2, 4 or 12.')};
export function amortizingSchedule(par:number,rate:number,count:number,balloon=0):CashFlowRow[]{
 positive(par,'Par');finite(rate,'Periodic rate');periods(count);finite(balloon,'Balloon');
 if(rate<=-1||rate>1)throw new Error('Periodic rate must be greater than -100% and at most 100%.');
 if(balloon<0||balloon>par)throw new Error('Balloon must be between zero and par.');
 const discount=Math.exp(-count*Math.log1p(rate));
 const annuity=rate===0?count:-Math.expm1(-count*Math.log1p(rate))/rate;
 const regular=(par-balloon*discount)/annuity;
 if(!Number.isFinite(regular))throw new Error('The payment cannot be represented with these inputs.');
 let balance=par;const result:CashFlowRow[]=[];
 for(let period=1;period<=count;period++){
  const opening=balance,interest=opening*rate;
  // Close using the actual remaining balance at the last date, avoiding floating-point residuals.
  const principal=period===count?opening-balloon:regular-interest;
  const finalBalloon=period===count?balloon:0;
  balance=period===count?0:opening-principal;
  const row={period,opening,interest,principal,balloon:finalBalloon,payment:interest+principal+finalBalloon,closing:balance};
  for(const value of Object.values(row))finite(value,'Schedule amount');
  result.push(row);
 }
 return result;
}
export function floatingCoupon(par:number,referenceDecimal:number,spreadBps:number,paymentsPerYear:number){
 positive(par,'Par');finite(referenceDecimal,'Reference rate');finite(spreadBps,'Spread');frequency(paymentsPerYear);
 const annualRate=referenceDecimal+spreadBps/10000;
 if(Math.abs(annualRate)>1)throw new Error('Combined annual rate must be between -100% and 100%.');
 return {annualRate,coupon:par*annualRate/paymentsPerYear};
}
export function indexedCoupon(par:number,baseIndex:number,currentIndex:number,annualRate:number,paymentsPerYear:number){
 positive(par,'Par');positive(baseIndex,'Base index');positive(currentIndex,'Current index');finite(annualRate,'Annual coupon');frequency(paymentsPerYear);
 if(annualRate<0||annualRate>1)throw new Error('Annual coupon must be between zero and 100%.');
 const adjustedPrincipal=par*currentIndex/baseIndex;
 finite(adjustedPrincipal,'Adjusted principal');
 return {adjustedPrincipal,coupon:adjustedPrincipal*annualRate/paymentsPerYear,maturityPrincipalWithFloor:Math.max(par,adjustedPrincipal)};
}
export function conversionTerms(par:number,conversionPrice:number,sharePrice:number){
 positive(par,'Par');positive(conversionPrice,'Conversion price');finite(sharePrice,'Share price');if(sharePrice<0)throw new Error('Share price cannot be negative.');
 const ratio=par/conversionPrice,value=ratio*sharePrice;
 finite(ratio,'Conversion ratio');finite(value,'Conversion value');
 return {ratio,value};
}
export function deferredSchedule(par:number,annualRate:number,paymentsPerYear:number,count:number,deferredPeriods:number):CashFlowRow[]{
 positive(par,'Par');finite(annualRate,'Annual coupon');frequency(paymentsPerYear);periods(count);
 if(annualRate<0||annualRate>1)throw new Error('Annual coupon must be between zero and 100%.');
 if(!Number.isInteger(deferredPeriods)||deferredPeriods<0||deferredPeriods>=count)throw new Error('Deferred periods must be an integer from zero to periods minus one.');
 return Array.from({length:count},(_,i)=>{const final=i===count-1,interest=i<deferredPeriods?0:par*annualRate/paymentsPerYear,payment=interest+(final?par:0);finite(payment,'Payment');return {period:i+1,opening:par,interest,principal:final?par:0,balloon:0,payment,closing:final?0:par}});
}
export const contingencyChoices=['none','call','put','conversion','coco'] as const;
export function contingencyMeaning(choice:typeof contingencyChoices[number]){
 switch(choice){
  case 'none':return 'No embedded contingent right selected.';
  case 'call':return 'Issuer controls redemption under the call dates and prices; refinancing flexibility can limit investor upside and increase reinvestment risk.';
  case 'put':return 'Holder controls redemption under the put terms; this supports investor downside protection but does not eliminate issuer default risk.';
  case 'conversion':return 'Holder can exchange debt for shares under the conversion terms; conversion value is share value, not a complete bond price.';
  case 'coco':return 'A specified contractual trigger, such as a regulatory capital breach, can cause automatic conversion or write-down; a stock-price decline alone is not the trigger.';
  default:throw new Error('Unknown contingency.');
 }
}
