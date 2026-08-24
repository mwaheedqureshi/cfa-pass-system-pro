import {useState} from 'react';

type Result={value:number}|{error:string};
export function capm(riskFreeRate:number,beta:number,expectedMarketReturn:number):Result{
 return{value:riskFreeRate+beta*(expectedMarketReturn-riskFreeRate)};
}
export function betaFromCorrelation(correlation:number,stockStdDev:number,marketStdDev:number):Result{
 if(marketStdDev<=0)return{error:'Market standard deviation must be positive.'};
 if(correlation<-1||correlation>1)return{error:'Correlation must be between -1 and 1.'};
 return{value:correlation*stockStdDev/marketStdDev};
}
export function adjustedBeta(rawBeta:number,w1:number):Result{
 if(w1<0||w1>1)return{error:'Weight w1 must be between 0 and 1.'};
 return{value:w1*rawBeta+(1-w1)*1.0};
}
export function unleverBeta(betaLComps:number,taxRate:number,debtToMve:number):Result{
 const denom=1+(1-taxRate)*debtToMve;
 if(denom<=0)return{error:'The unlevering denominator must be positive.'};
 return{value:betaLComps/denom};
}
export function releverBeta(unleveredBeta:number,taxRate:number,debtToMveFirm:number):Result{
 return{value:unleveredBeta*(1+(1-taxRate)*debtToMveFirm)};
}
export function capmWithCRP(riskFreeRate:number,beta:number,mrpDeveloped:number,sovereignSpread:number,equityStdDev:number,bondStdDev:number):Result{
 if(bondStdDev<=0)return{error:'Bond market standard deviation must be positive.'};
 const crp=sovereignSpread*(equityStdDev/bondStdDev);
 return{value:riskFreeRate+beta*(mrpDeveloped+crp)};
}
export function multiFactorRequiredReturn(riskFreeRate:number,betas:number[],premiums:number[]):Result{
 if(betas.length!==premiums.length)return{error:'Each factor beta must have a matching risk premium.'};
 if(betas.length===0)return{error:'Enter at least one factor.'};
 const sum=betas.reduce((total,b,i)=>total+b*premiums[i],0);
 return{value:riskFreeRate+sum};
}

const pct=(x:number)=>(x*100).toFixed(2)+'%';
export function CostOfEquityFactorLab(){
 const[rf,setRf]=useState(3.5),[beta,setBeta]=useState(1.3),[erm,setErm]=useState(9.0);
 const[corr,setCorr]=useState(0.55),[sigmaI,setSigmaI]=useState(38),[sigmaM,setSigmaM]=useState(19);
 const[betaLComps,setBetaLComps]=useState(1.40),[tax,setTax]=useState(25),[dToMve,setDToMve]=useState(50);
 const[dToMveFirm,setDToMveFirm]=useState(80),[taxFirm,setTaxFirm]=useState(28);
 const[rfCrp,setRfCrp]=useState(4.5),[betaCrp,setBetaCrp]=useState(1.2),[mrpDev,setMrpDev]=useState(5.0),[spread,setSpread]=useState(2.0),[sigmaEq,setSigmaEq]=useState(30),[sigmaBond,setSigmaBond]=useState(12);
 const[rfMf,setRfMf]=useState(4.0),[betasText,setBetasText]=useState('1.15, -0.25, 0.30, 0.15'),[premsText,setPremsText]=useState('6.0, 2.0, 3.5, 5.0');

 const capmResult=capm(rf/100,beta,erm/100);
 const betaResult=betaFromCorrelation(corr,sigmaI/100,sigmaM/100);
 const unleveredResult=unleverBeta(betaLComps,tax/100,dToMve/100);
 const releveredResult='value'in unleveredResult?releverBeta(unleveredResult.value,taxFirm/100,dToMveFirm/100):unleveredResult;
 const crpResult=capmWithCRP(rfCrp/100,betaCrp,mrpDev/100,spread/100,sigmaEq/100,sigmaBond/100);
 const betasArr=betasText.split(',').map(x=>Number(x.trim())).filter(x=>!Number.isNaN(x));
 const premsArr=premsText.split(',').map(x=>Number(x.trim())/100).filter(x=>!Number.isNaN(x));
 const mfResult=multiFactorRequiredReturn(rfMf/100,betasArr,premsArr);

 return <section className="card mt-6" aria-labelledby="cost-of-equity-factor-lab"><h2 id="cost-of-equity-factor-lab">Cost of Equity and Factor Model Lab</h2><p className="muted mt-2">Calculate LM12 CAPM required returns, beta estimates, unlevered/relevered beta, a country-risk-premium-adjusted CAPM, and general multi-factor (APT / four-factor) required returns.</p>
 <h3 className="mt-4 text-sm font-semibold">CAPM</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="label">Risk-free rate %<input aria-label="Risk-free rate percent" type="number" step="0.1" value={rf} onChange={e=>setRf(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Beta<input aria-label="Beta" type="number" step="0.01" value={beta} onChange={e=>setBeta(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Expected market return %<input aria-label="Expected market return percent" type="number" step="0.1" value={erm} onChange={e=>setErm(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Required return</dt><dd>{'value'in capmResult?pct(capmResult.value):capmResult.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Beta from Correlation and Standard Deviations</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="label">Correlation<input aria-label="Correlation with the market" type="number" step="0.01" value={corr} onChange={e=>setCorr(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Stock std dev %<input aria-label="Stock standard deviation percent" type="number" step="0.1" value={sigmaI} onChange={e=>setSigmaI(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Market std dev %<input aria-label="Market standard deviation percent" type="number" step="0.1" value={sigmaM} onChange={e=>setSigmaM(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Beta</dt><dd>{'value'in betaResult?betaResult.value.toFixed(2):betaResult.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Unlever and Relever Beta</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><label className="label">Comparable levered beta<input aria-label="Comparable group average levered beta" type="number" step="0.01" value={betaLComps} onChange={e=>setBetaLComps(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Comparable tax rate %<input aria-label="Comparable group average tax rate percent" type="number" step="1" value={tax} onChange={e=>setTax(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Comparable D/MVE %<input aria-label="Comparable group average debt to market value of equity percent" type="number" step="1" value={dToMve} onChange={e=>setDToMve(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Firm tax rate %<input aria-label="Target firm tax rate percent" type="number" step="1" value={taxFirm} onChange={e=>setTaxFirm(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Firm D/MVE %<input aria-label="Target firm debt to market value of equity percent" type="number" step="1" value={dToMveFirm} onChange={e=>setDToMveFirm(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3 grid gap-2 sm:grid-cols-2" aria-live="polite"><div className="stat-card"><dt>Unlevered beta</dt><dd>{'value'in unleveredResult?unleveredResult.value.toFixed(2):unleveredResult.error}</dd></div><div className="stat-card"><dt>Relevered beta (target firm)</dt><dd>{'value'in releveredResult?releveredResult.value.toFixed(2):releveredResult.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">CAPM with a Country Risk Premium</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-6"><label className="label">Risk-free rate %<input aria-label="CRP risk-free rate percent" type="number" step="0.1" value={rfCrp} onChange={e=>setRfCrp(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Beta<input aria-label="CRP beta" type="number" step="0.01" value={betaCrp} onChange={e=>setBetaCrp(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Developed MRP %<input aria-label="Developed market MRP percent" type="number" step="0.1" value={mrpDev} onChange={e=>setMrpDev(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Sovereign spread %<input aria-label="Sovereign bond yield spread percent" type="number" step="0.1" value={spread} onChange={e=>setSpread(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Equity std dev %<input aria-label="Country equity market standard deviation percent" type="number" step="0.1" value={sigmaEq} onChange={e=>setSigmaEq(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Bond std dev %<input aria-label="Country bond market standard deviation percent" type="number" step="0.1" value={sigmaBond} onChange={e=>setSigmaBond(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Required return</dt><dd>{'value'in crpResult?pct(crpResult.value):crpResult.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">General Multi-Factor Required Return (APT / Four-Factor)</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="label">Risk-free rate %<input aria-label="Multi-factor risk-free rate percent" type="number" step="0.1" value={rfMf} onChange={e=>setRfMf(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Factor betas (comma-separated)<input aria-label="Factor betas, comma separated" type="text" value={betasText} onChange={e=>setBetasText(e.target.value)} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Factor premiums % (comma-separated)<input aria-label="Factor risk premiums percent, comma separated" type="text" value={premsText} onChange={e=>setPremsText(e.target.value)} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Required return</dt><dd>{'value'in mfResult?pct(mfResult.value):mfResult.error}</dd></div></dl>
 </section>;
}
