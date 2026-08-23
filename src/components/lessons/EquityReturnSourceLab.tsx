import {useState} from 'react';

type Result={value:number}|{error:string};
export function holdingReturn(beginning:number,ending:number,dividend=0):Result{
 if(beginning<=0)return{error:'Beginning price must be positive.'};
 return{value:(ending-beginning+dividend)/beginning};
}
export function exDividendResidual(observed:number,dividendEffect:number,marketEffect:number){
 return observed-dividendEffect-marketEffect;
}
export function dividendFutureValue(dividend:number,rate:number,periodFraction:number):Result{
 if(dividend<0||periodFraction<0)return{error:'Dividend and time must be non-negative.'};
 return{value:dividend*(1+rate)**periodFraction};
}
export function onePeriodPrice(target:number,dividend:number,requiredReturn:number):Result{
 if(requiredReturn<=-1)return{error:'Required return must be greater than -100%.'};
 return{value:(target+dividend)/(1+requiredReturn)};
}
export function multiPeriodPrice(terminal:number,dividend:number,requiredReturn:number,periods:number):Result{
 if(requiredReturn<=-1||periods<1||!Number.isInteger(periods))return{error:'Use whole periods and a required return greater than -100%.'};
 let pv=terminal/(1+requiredReturn)**periods;for(let i=1;i<=periods;i++)pv+=dividend/(1+requiredReturn)**i;return{value:pv};
}

const pct=(x:number)=>`${(x*100).toFixed(2)}%`;
export function EquityReturnSourceLab(){
 const[beginning,setBeginning]=useState(20),[ending,setEnding]=useState(22.5),[dividend,setDividend]=useState(1),[target,setTarget]=useState(55),[discount,setDiscount]=useState(12),[periods,setPeriods]=useState(3);
 const ret=holdingReturn(beginning,ending,dividend),price=onePeriodPrice(target,dividend,discount/100),multi=multiPeriodPrice(65,2.5,discount/100,periods),residual=exDividendResidual(-.0462,-.0255,-.0117),fv=dividendFutureValue(dividend,.01,.5);
 return <section className="card mt-6" aria-labelledby="equity-return-lab"><h2 id="equity-return-lab">Equity Return Source Lab</h2><p className="muted mt-2">Calculate LM4 return, ex-dividend, reinvestment, and equity-price relationships with consistent timing.</p><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><label className="label">Beginning price<input aria-label="Beginning price" type="number" step="0.01" value={beginning} onChange={e=>setBeginning(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Ending price<input aria-label="Ending price" type="number" step="0.01" value={ending} onChange={e=>setEnding(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Dividend<input aria-label="Dividend" type="number" step="0.01" value={dividend} onChange={e=>setDividend(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">One-year target<input aria-label="One-year target" type="number" step="0.01" value={target} onChange={e=>setTarget(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Required return %<input aria-label="Required return percent" type="number" step="0.1" value={discount} onChange={e=>setDiscount(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><label className="label mt-3 max-w-xs">Multi-period horizon<input aria-label="Multi-period horizon" type="number" min="1" step="1" value={periods} onChange={e=>setPeriods(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><dl className="mt-4 grid gap-2 sm:grid-cols-3" aria-live="polite"><div className="stat-card"><dt>Total return</dt><dd>{'value'in ret?pct(ret.value):ret.error}</dd></div><div className="stat-card"><dt>One-period price</dt><dd>{'value'in price?price.value.toFixed(2):price.error}</dd></div><div className="stat-card"><dt>Multi-period price</dt><dd>{'value'in multi?multi.value.toFixed(2):multi.error}</dd></div><div className="stat-card"><dt>Dividend FV at 1%</dt><dd>{'value'in fv?fv.value.toFixed(3):fv.error}</dd></div><div className="stat-card"><dt>Ex-date residual</dt><dd>{pct(residual)}</dd></div></dl></section>;
}
