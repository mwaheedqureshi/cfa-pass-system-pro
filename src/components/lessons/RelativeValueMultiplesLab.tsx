import {useState} from 'react';

type Result={value:number}|{error:string};
export function justifiedPB(roe:number,growth:number,requiredReturn:number):Result{
 if(requiredReturn<=growth)return{error:'Required return must exceed the growth rate.'};
 return{value:(roe-growth)/(requiredReturn-growth)};
}
export function justifiedPE(payoutRatio:number,growth:number,requiredReturn:number):Result{
 if(requiredReturn<=growth)return{error:'Required return must exceed the growth rate.'};
 return{value:payoutRatio*(1+growth)/(requiredReturn-growth)};
}
export function justifiedPS(netProfitMargin:number,payoutRatio:number,growth:number,requiredReturn:number):Result{
 if(requiredReturn<=growth)return{error:'Required return must exceed the growth rate.'};
 return{value:netProfitMargin*payoutRatio*(1+growth)/(requiredReturn-growth)};
}
export function justifiedEvEbitda(taxRate:number,wacc:number,growth:number,depreciation:number,ebitda:number,capex:number,deltaWorkingCapital=0):Result{
 if(wacc<=growth)return{error:'WACC must exceed the growth rate.'};
 if(ebitda<=0)return{error:'EBITDA must be positive.'};
 const spread=wacc-growth;
 const value=(1-taxRate)/spread+(depreciation*taxRate/ebitda)/spread-(capex/ebitda)/spread-(deltaWorkingCapital/ebitda)/spread;
 return{value};
}
export function pvgoRatio(nextPeriodEps:number,price:number,requiredReturn:number):Result{
 if(price<=0)return{error:'Price must be positive.'};
 return{value:1-(nextPeriodEps/price)/requiredReturn};
}
export function justifiedDividendYield(requiredReturn:number,growth:number):Result{
 if(requiredReturn<=growth)return{error:'Required return must exceed the growth rate.'};
 return{value:(requiredReturn-growth)/(1+growth)};
}

const num=(x:number)=>x.toFixed(2);
export function RelativeValueMultiplesLab(){
 const[roe,setRoe]=useState(20),[payout,setPayout]=useState(80),[growth,setGrowth]=useState(3),[re,setRe]=useState(8),[margin,setMargin]=useState(15);
 const[price,setPrice]=useState(50),[nextEps,setNextEps]=useState(3);
 const[tax,setTax]=useState(30),[wacc,setWacc]=useState(7.1),[gEv,setGEv]=useState(2),[dep,setDep]=useState(150),[ebitda,setEbitda]=useState(300),[capex,setCapex]=useState(190);
 const pb=justifiedPB(roe/100,growth/100,re/100);
 const pe=justifiedPE(payout/100,growth/100,re/100);
 const ps=justifiedPS(margin/100,payout/100,growth/100,re/100);
 const divYield=justifiedDividendYield(re/100,growth/100);
 const pvgo=pvgoRatio(nextEps,price,re/100);
 const evEbitda=justifiedEvEbitda(tax/100,wacc/100,gEv/100,dep,ebitda,capex);
 return <section className="card mt-6" aria-labelledby="relative-value-multiples-lab"><h2 id="relative-value-multiples-lab">Relative Value Multiples Lab</h2><p className="muted mt-2">Calculate LM7 justified P/B, P/E, P/S, dividend yield, PVGO, and EV/EBITDA relationships using the method of forecasted fundamentals.</p>
 <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><label className="label">ROE %<input aria-label="Return on equity percent" type="number" step="0.1" value={roe} onChange={e=>setRoe(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Payout ratio %<input aria-label="Payout ratio percent" type="number" step="1" value={payout} onChange={e=>setPayout(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Growth rate %<input aria-label="Growth rate percent" type="number" step="0.1" value={growth} onChange={e=>setGrowth(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Required return %<input aria-label="Required return percent" type="number" step="0.1" value={re} onChange={e=>setRe(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Net profit margin %<input aria-label="Net profit margin percent" type="number" step="0.1" value={margin} onChange={e=>setMargin(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite"><div className="stat-card"><dt>Justified P/B</dt><dd>{'value'in pb?num(pb.value):pb.error}</dd></div><div className="stat-card"><dt>Justified P/E</dt><dd>{'value'in pe?num(pe.value):pe.error}</dd></div><div className="stat-card"><dt>Justified P/S</dt><dd>{'value'in ps?num(ps.value):ps.error}</dd></div><div className="stat-card"><dt>Justified dividend yield</dt><dd>{'value'in divYield?`${(divYield.value*100).toFixed(2)}%`:divYield.error}</dd></div></dl>
 <div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="label">Price<input aria-label="Price per share" type="number" step="0.01" value={price} onChange={e=>setPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Next-period EPS<input aria-label="Next-period EPS" type="number" step="0.01" value={nextEps} onChange={e=>setNextEps(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>PVGO / price</dt><dd>{'value'in pvgo?`${(pvgo.value*100).toFixed(2)}%`:pvgo.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Justified EV/EBITDA</h3><div className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-6"><label className="label">Tax rate %<input aria-label="Tax rate percent" type="number" step="1" value={tax} onChange={e=>setTax(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">WACC %<input aria-label="WACC percent" type="number" step="0.1" value={wacc} onChange={e=>setWacc(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Growth %<input aria-label="EV growth percent" type="number" step="0.1" value={gEv} onChange={e=>setGEv(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Depreciation<input aria-label="Depreciation" type="number" step="1" value={dep} onChange={e=>setDep(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">EBITDA<input aria-label="EBITDA" type="number" step="1" value={ebitda} onChange={e=>setEbitda(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">CapEx<input aria-label="Capital expenditures" type="number" step="1" value={capex} onChange={e=>setCapex(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Justified EV/EBITDA</dt><dd>{'value'in evEbitda?num(evEbitda.value):evEbitda.error}</dd></div></dl>
 </section>;
}
