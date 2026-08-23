import {useState} from 'react';

type Result={value:number}|{error:string};
export function bookValuePerShare(equity:number,shares:number):Result{
 if(shares<=0)return{error:'Shares outstanding must be positive.'};
 return{value:equity/shares};
}
export function priceToBook(price:number,bvePerShare:number):Result{
 if(bvePerShare<=0)return{error:'Book value per share must be positive.'};
 return{value:price/bvePerShare};
}
export function enterpriseValue(equityMarketValue:number,debtMarketValue:number,preferredMarketValue:number,cashAndShortTermInvestments:number):number{
 return equityMarketValue+debtMarketValue+preferredMarketValue-cashAndShortTermInvestments;
}
export function evMultiple(ev:number,metric:number):Result{
 if(metric<=0)return{error:'Revenue or operating-profit measure must be positive.'};
 return{value:ev/metric};
}
export function scenarioWeightedValue(scenarios:{probability:number,price:number}[]):Result{
 const total=scenarios.reduce((sum,s)=>sum+s.probability,0);
 if(Math.abs(total-1)>0.001)return{error:'Scenario probabilities must sum to 100%.'};
 return{value:scenarios.reduce((sum,s)=>sum+s.probability*s.price,0)};
}

const num=(x:number)=>x.toFixed(2);
export function EquityValuationBuildingBlocksLab(){
 const[price,setPrice]=useState(95),[shares,setShares]=useState(10),[equity,setEquity]=useState(200),[debt,setDebt]=useState(500),[cash,setCash]=useState(100),[ebitda,setEbitda]=useState(150);
 const[worst,setWorst]=useState(18.25),[base,setBase]=useState(26.59),[best,setBest]=useState(34.93),[pWorst,setPWorst]=useState(30),[pBase,setPBase]=useState(50),[pBest,setPBest]=useState(20);
 const bvps=bookValuePerShare(equity,shares),pb=('value'in bvps)?priceToBook(price,bvps.value):bvps;
 const ev=enterpriseValue(price*shares,debt,0,cash),evEbitda=evMultiple(ev,ebitda);
 const scenarios=[{probability:pWorst/100,price:worst},{probability:pBase/100,price:base},{probability:pBest/100,price:best}],weighted=scenarioWeightedValue(scenarios);
 return <section className="card mt-6" aria-labelledby="equity-valuation-lab"><h2 id="equity-valuation-lab">Equity Valuation Building Blocks Lab</h2><p className="muted mt-2">Calculate LM5 book value, price-to-book, enterprise value, EV multiple, and probability-weighted intrinsic value relationships.</p><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><label className="label">Price per share<input aria-label="Price per share" type="number" step="0.01" value={price} onChange={e=>setPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Shares outstanding<input aria-label="Shares outstanding" type="number" step="0.01" value={shares} onChange={e=>setShares(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Book value of equity<input aria-label="Book value of equity" type="number" step="0.01" value={equity} onChange={e=>setEquity(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Market value of debt<input aria-label="Market value of debt" type="number" step="0.01" value={debt} onChange={e=>setDebt(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Cash and short-term investments<input aria-label="Cash and short-term investments" type="number" step="0.01" value={cash} onChange={e=>setCash(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">EBITDA<input aria-label="EBITDA" type="number" step="0.01" value={ebitda} onChange={e=>setEbitda(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><dl className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite"><div className="stat-card"><dt>Book value per share</dt><dd>{'value'in bvps?num(bvps.value):bvps.error}</dd></div><div className="stat-card"><dt>Price-to-book</dt><dd>{'value'in pb?num(pb.value):pb.error}</dd></div><div className="stat-card"><dt>Enterprise value</dt><dd>{num(ev)}</dd></div><div className="stat-card"><dt>EV / EBITDA</dt><dd>{'value'in evEbitda?num(evEbitda.value):evEbitda.error}</dd></div></dl><h3 className="mt-6 text-sm font-semibold">Scenario-weighted intrinsic value</h3><div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="label">Worst case price / probability %<input aria-label="Worst case price" type="number" step="0.01" value={worst} onChange={e=>setWorst(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/><input aria-label="Worst case probability" type="number" step="1" value={pWorst} onChange={e=>setPWorst(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Base case price / probability %<input aria-label="Base case price" type="number" step="0.01" value={base} onChange={e=>setBase(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/><input aria-label="Base case probability" type="number" step="1" value={pBase} onChange={e=>setPBase(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Best case price / probability %<input aria-label="Best case price" type="number" step="0.01" value={best} onChange={e=>setBest(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/><input aria-label="Best case probability" type="number" step="1" value={pBest} onChange={e=>setPBest(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><dl className="mt-3 grid gap-2 sm:grid-cols-2" aria-live="polite"><div className="stat-card"><dt>Weighted intrinsic value</dt><dd>{'value'in weighted?num(weighted.value):weighted.error}</dd></div><div className="stat-card"><dt>Expected return vs. price</dt><dd>{'value'in weighted?`${(((weighted.value-price)/price)*100).toFixed(2)}%`:weighted.error}</dd></div></dl></section>;
}
