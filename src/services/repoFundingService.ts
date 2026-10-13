export type RepoScenario={collateralValue:number;initialMarginPercent:number;annualRepoRatePercent:number;days:number;dayBasis:360|365;elapsedDays:number;currentCollateralValue:number;currentCashLiability?:number;shortCoverCost?:number};
export const initialRepoScenario:RepoScenario={collateralValue:1050000,initialMarginPercent:105,annualRepoRatePercent:.36,days:30,dayBasis:360,elapsedDays:10,currentCollateralValue:1030000};
function finite(value:number,label:string){if(!Number.isFinite(value))throw new Error(label+' must be finite.')}
function nonnegative(value:number,label:string){finite(value,label);if(value<0)throw new Error(label+' must be nonnegative.')}
function positive(value:number,label:string){finite(value,label);if(value<=0)throw new Error(label+' must be positive.')}
export function repoInitialFunding(collateralValue:number,marginRatio:number){
 positive(collateralValue,'Initial collateral value');positive(marginRatio,'Initial margin ratio');
 const cashAdvanced=collateralValue/marginRatio,haircut=1-1/marginRatio,ownFunding=collateralValue-cashAdvanced;
 for(const [label,value] of Object.entries({cashAdvanced,haircut,ownFunding}))finite(value,label);
 return{cashAdvanced,haircut,ownFunding};
}
export function repoRepurchase(cashAdvanced:number,annualRateDecimal:number,days:number,dayBasis:number){
 positive(cashAdvanced,'Cash advanced');finite(annualRateDecimal,'Annual repo rate');
 if(!Number.isInteger(days)||days<0)throw new Error('Days must be a nonnegative integer.');
 if(dayBasis!==360&&dayBasis!==365)throw new Error('Day basis must be 360 or 365.');
 const interest=cashAdvanced*annualRateDecimal*days/dayBasis,repurchaseAmount=cashAdvanced+interest;
 finite(interest,'Repo interest');positive(repurchaseAmount,'Repurchase amount');
 return{interest,repurchaseAmount};
}
export function repoVariationMargin(marginRatio:number,currentCashLiability:number,currentCollateralValue:number){
 positive(marginRatio,'Initial margin ratio');nonnegative(currentCashLiability,'Current cash liability');nonnegative(currentCollateralValue,'Current collateral value');
 const requiredCollateral=marginRatio*currentCashLiability,raw=requiredCollateral-currentCollateralValue;
 finite(requiredCollateral,'Required collateral');finite(raw,'Variation margin');
 // Normalize only sub-cent arithmetic noise; keep monetary calculations unrounded.
 const variationMargin=Math.abs(raw)<1e-8?0:raw;
 return{requiredCollateral,variationMargin,direction:variationMargin>0?'add collateral':variationMargin<0?'release collateral':'no transfer'};
}
export function reverseRepoShortProfit(cashLent:number,repurchaseAmount:number,shortSaleProceeds:number,coverCost:number){
 positive(cashLent,'Cash lent');positive(repurchaseAmount,'Repurchase amount');nonnegative(shortSaleProceeds,'Short-sale proceeds');nonnegative(coverCost,'Short-cover cost');
 const initialNetCash=shortSaleProceeds-cashLent,finalNetCash=repurchaseAmount-coverCost,profit=initialNetCash+finalNetCash;
 finite(profit,'Short-strategy cash profit');
 return{initialNetCash,finalNetCash,profit};
}
export function calculateRepoScenario(s:RepoScenario){
 finite(s.initialMarginPercent,'Initial margin');finite(s.annualRepoRatePercent,'Annual repo rate');
 if(!Number.isInteger(s.elapsedDays)||s.elapsedDays<0||s.elapsedDays>s.days)throw new Error('Review day must be an integer between zero and the repo term.');
 const marginRatio=s.initialMarginPercent/100,annualRateDecimal=s.annualRepoRatePercent/100;
 const initial=repoInitialFunding(s.collateralValue,marginRatio);
 const maturity=repoRepurchase(initial.cashAdvanced,annualRateDecimal,s.days,s.dayBasis);
 const accrued=repoRepurchase(initial.cashAdvanced,annualRateDecimal,s.elapsedDays,s.dayBasis);
 const currentCashLiability=s.currentCashLiability??accrued.repurchaseAmount;
 const review=repoVariationMargin(marginRatio,currentCashLiability,s.currentCollateralValue);
 const short=s.shortCoverCost===undefined?undefined:reverseRepoShortProfit(initial.cashAdvanced,maturity.repurchaseAmount,s.collateralValue,s.shortCoverCost);
 return{marginRatio,annualRateDecimal,...initial,...maturity,currentCashLiability,...review,short};
}
