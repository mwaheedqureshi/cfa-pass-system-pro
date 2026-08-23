import {useState} from 'react';

type Result={value:number}|{error:string};
export function constantGrowthValue(nextCashFlow:number,requiredReturn:number,growth:number):Result{
 if(requiredReturn<=growth)return{error:'Required return must exceed the growth rate.'};
 return{value:nextCashFlow/(requiredReturn-growth)};
}
export function impliedGrowthRate(nextCashFlow:number,price:number,requiredReturn:number):Result{
 if(price<=0)return{error:'Price must be positive.'};
 return{value:requiredReturn-nextCashFlow/price};
}
export function twoStageGrowthValue(cf0:number,shortGrowth:number,years:number,longGrowth:number,requiredReturn:number):Result{
 if(requiredReturn<=longGrowth)return{error:'Required return must exceed the long-term growth rate.'};
 if(years<1||!Number.isInteger(years))return{error:'Years must be a whole number of at least 1.'};
 let pv=0,cf=cf0;
 for(let i=1;i<=years;i++){cf=cf0*(1+shortGrowth)**i;pv+=cf/(1+requiredReturn)**i}
 const terminalCf=cf*(1+longGrowth),terminalValue=terminalCf/(requiredReturn-longGrowth);
 return{value:pv+terminalValue/(1+requiredReturn)**years};
}
export function wacc(weightDebt:number,costDebt:number,taxRate:number,weightEquity:number,costEquity:number):Result{
 if(Math.abs(weightDebt+weightEquity-1)>0.001)return{error:'Debt and equity weights must sum to 100%.'};
 return{value:weightDebt*costDebt*(1-taxRate)+weightEquity*costEquity};
}
export function preferredValueFiniteMaturity(dividend:number,parValue:number,requiredReturn:number,periods:number):Result{
 if(requiredReturn<=0||periods<1||!Number.isInteger(periods))return{error:'Use a positive required return and a whole number of periods.'};
 let pv=parValue/(1+requiredReturn)**periods;
 for(let i=1;i<=periods;i++)pv+=dividend/(1+requiredReturn)**i;
 return{value:pv};
}
export function preferredValuePerpetual(dividend:number,requiredReturn:number):Result{
 if(requiredReturn<=0)return{error:'Required return must be positive.'};
 return{value:dividend/requiredReturn};
}

const num=(x:number)=>x.toFixed(2);
export function DcfGrowthPreferredValuationLab(){
 const[cf0,setCf0]=useState(3.5),[shortGrowth,setShortGrowth]=useState(12),[years,setYears]=useState(3),[longGrowth,setLongGrowth]=useState(4),[requiredReturn,setRequiredReturn]=useState(8.5);
 const[price,setPrice]=useState(200),[nextCf,setNextCf]=useState(8.4);
 const[wD,setWD]=useState(20),[rD,setRD]=useState(6),[tax,setTax]=useState(20),[rE,setRE]=useState(12);
 const[prefDividend,setPrefDividend]=useState(77.5),[prefPar,setPrefPar]=useState(1000),[prefReturn,setPrefReturn]=useState(8),[prefPeriods,setPrefPeriods]=useState(3);
 const constant=constantGrowthValue(cf0,requiredReturn/100,longGrowth/100);
 const implied=impliedGrowthRate(nextCf,price,requiredReturn/100);
 const twoStage=twoStageGrowthValue(cf0,shortGrowth/100,years,longGrowth/100,requiredReturn/100);
 const waccResult=wacc(wD/100,rD/100,tax/100,(100-wD)/100,rE/100);
 const prefFinite=preferredValueFiniteMaturity(prefDividend,prefPar,prefReturn/100,prefPeriods);
 const prefPerp=preferredValuePerpetual(prefDividend,prefReturn/100);
 return <section className="card mt-6" aria-labelledby="dcf-growth-preferred-lab"><h2 id="dcf-growth-preferred-lab">DCF Growth and Preferred Valuation Lab</h2><p className="muted mt-2">Calculate LM6 constant-growth, implied-growth, two-stage growth, WACC, and preferred stock valuation relationships.</p>
 <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><label className="label">Base cash flow (CF0)<input aria-label="Base cash flow" type="number" step="0.01" value={cf0} onChange={e=>setCf0(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Short-term growth %<input aria-label="Short-term growth percent" type="number" step="0.1" value={shortGrowth} onChange={e=>setShortGrowth(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Short-term years<input aria-label="Short-term years" type="number" min="1" step="1" value={years} onChange={e=>setYears(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Long-term growth %<input aria-label="Long-term growth percent" type="number" step="0.1" value={longGrowth} onChange={e=>setLongGrowth(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Required return %<input aria-label="Required return percent" type="number" step="0.1" value={requiredReturn} onChange={e=>setRequiredReturn(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-4 grid gap-2 sm:grid-cols-2" aria-live="polite"><div className="stat-card"><dt>Constant growth value</dt><dd>{'value'in constant?num(constant.value):constant.error}</dd></div><div className="stat-card"><dt>Two-stage growth value</dt><dd>{'value'in twoStage?num(twoStage.value):twoStage.error}</dd></div></dl>
 <div className="mt-4 grid gap-3 sm:grid-cols-3"><label className="label">Market price<input aria-label="Market price" type="number" step="0.01" value={price} onChange={e=>setPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Next-period cash flow<input aria-label="Next-period cash flow" type="number" step="0.01" value={nextCf} onChange={e=>setNextCf(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><div className="stat-card"><dt>Implied growth rate</dt><dd>{'value'in implied?`${(implied.value*100).toFixed(2)}%`:implied.error}</dd></div></div>
 <h3 className="mt-6 text-sm font-semibold">Weighted average cost of capital</h3><div className="mt-3 grid gap-3 sm:grid-cols-4"><label className="label">Debt weight %<input aria-label="Debt weight percent" type="number" step="1" value={wD} onChange={e=>setWD(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Cost of debt %<input aria-label="Cost of debt percent" type="number" step="0.1" value={rD} onChange={e=>setRD(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Tax rate %<input aria-label="Tax rate percent" type="number" step="1" value={tax} onChange={e=>setTax(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Cost of equity %<input aria-label="Cost of equity percent" type="number" step="0.1" value={rE} onChange={e=>setRE(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>WACC</dt><dd>{'value'in waccResult?`${(waccResult.value*100).toFixed(2)}%`:waccResult.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Preferred stock valuation</h3><div className="mt-3 grid gap-3 sm:grid-cols-4"><label className="label">Preferred dividend<input aria-label="Preferred dividend" type="number" step="0.01" value={prefDividend} onChange={e=>setPrefDividend(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Par value<input aria-label="Par value" type="number" step="1" value={prefPar} onChange={e=>setPrefPar(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Required return %<input aria-label="Preferred required return percent" type="number" step="0.1" value={prefReturn} onChange={e=>setPrefReturn(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Periods to maturity<input aria-label="Periods to maturity" type="number" min="1" step="1" value={prefPeriods} onChange={e=>setPrefPeriods(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><dl className="mt-3 grid gap-2 sm:grid-cols-2" aria-live="polite"><div className="stat-card"><dt>Finite-maturity value</dt><dd>{'value'in prefFinite?num(prefFinite.value):prefFinite.error}</dd></div><div className="stat-card"><dt>Perpetual value</dt><dd>{'value'in prefPerp?num(prefPerp.value):prefPerp.error}</dd></div></dl>
 </section>;
}
