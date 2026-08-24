import {useState} from 'react';

type Result={value:number}|{error:string};
export function operatingProfit(quantity:number,price:number,variableCostPerUnit:number,fixedCosts:number):Result{
 if(quantity<0)return{error:'Quantity cannot be negative.'};
 if(price<=variableCostPerUnit)return{error:'Price must exceed variable cost per unit.'};
 return{value:quantity*(price-variableCostPerUnit)-fixedCosts};
}
export function cashConversionCycle(daysInventoryOnHand:number,daysSalesOutstanding:number,daysPayablesOutstanding:number):Result{
 if(daysInventoryOnHand<0||daysSalesOutstanding<0||daysPayablesOutstanding<0)return{error:'Days inputs cannot be negative.'};
 return{value:daysInventoryOnHand+daysSalesOutstanding-daysPayablesOutstanding};
}
export function degreeOfFinancialLeverage(pctChangeNetIncome:number,pctChangeOperatingIncome:number):Result{
 if(pctChangeOperatingIncome===0)return{error:'Percentage change in operating income cannot be zero.'};
 return{value:pctChangeNetIncome/pctChangeOperatingIncome};
}

const num=(x:number)=>x.toFixed(2);
export function CompanyAnalysisLab(){
 const[qty,setQty]=useState(10000),[price,setPrice]=useState(50),[vc,setVc]=useState(30),[fc,setFc]=useState(120000);
 const[doh,setDoh]=useState(45),[dso,setDso]=useState(30),[dpo,setDpo]=useState(40);
 const[pctNi,setPctNi]=useState(25),[pctOi,setPctOi]=useState(10);
 const opProfit=operatingProfit(qty,price,vc,fc);
 const ccc=cashConversionCycle(doh,dso,dpo);
 const dfl=degreeOfFinancialLeverage(pctNi,pctOi);
 return <section className="card mt-6" aria-labelledby="company-analysis-lab"><h2 id="company-analysis-lab">Company Analysis Lab</h2><p className="muted mt-2">Calculate LM10 operating profit under a given cost structure, the cash conversion cycle, and the degree of financial leverage.</p>
 <h3 className="mt-4 text-sm font-semibold">Operating Profit</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><label className="label">Quantity<input aria-label="Quantity sold" type="number" step="1" value={qty} onChange={e=>setQty(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Price per unit<input aria-label="Price per unit" type="number" step="0.01" value={price} onChange={e=>setPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Variable cost per unit<input aria-label="Variable cost per unit" type="number" step="0.01" value={vc} onChange={e=>setVc(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Fixed costs<input aria-label="Fixed costs" type="number" step="1" value={fc} onChange={e=>setFc(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Operating profit</dt><dd>{'value'in opProfit?num(opProfit.value):opProfit.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Cash Conversion Cycle</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="label">Days inventory on hand<input aria-label="Days inventory on hand" type="number" step="1" value={doh} onChange={e=>setDoh(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Days sales outstanding<input aria-label="Days sales outstanding" type="number" step="1" value={dso} onChange={e=>setDso(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Days payables outstanding<input aria-label="Days payables outstanding" type="number" step="1" value={dpo} onChange={e=>setDpo(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Cash conversion cycle (days)</dt><dd>{'value'in ccc?num(ccc.value):ccc.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Degree of Financial Leverage</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="label">% change in net income<input aria-label="Percent change in net income" type="number" step="0.1" value={pctNi} onChange={e=>setPctNi(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">% change in operating income<input aria-label="Percent change in operating income" type="number" step="0.1" value={pctOi} onChange={e=>setPctOi(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Degree of financial leverage</dt><dd>{'value'in dfl?`${num(dfl.value)}x`:dfl.error}</dd></div></dl>
 </section>;
}
