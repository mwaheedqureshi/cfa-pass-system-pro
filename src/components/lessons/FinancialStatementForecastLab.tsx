import {useState} from 'react';

type Result={value:number}|{error:string};
export function disaggregatedFCFF(revenue:number,cogs:number,sga:number,depreciationAmortization:number,taxRate:number,deltaWorkingCapital:number,deltaLongTermAssets:number):Result{
 if(taxRate<0||taxRate>=1)return{error:'Tax rate must be between 0 and 100%.'};
 const nopat=(revenue-cogs-sga-depreciationAmortization)*(1-taxRate);
 const netInvestment=deltaWorkingCapital+deltaLongTermAssets;
 return{value:nopat-netInvestment};
}
export function financingNeeds(deltaOperatingAssets:number,deltaNonDebtLiabilities:number,netIncome:number,dividends:number):number{
 return deltaOperatingAssets-deltaNonDebtLiabilities-(netIncome-dividends);
}
export function startUpValuation(terminalFundamental:number,multiple:number,roi:number):Result{
 if(roi<=0)return{error:'Target ROI must be positive.'};
 return{value:(terminalFundamental*multiple)/roi};
}
export function irrFromROI(roi:number,years:number):Result{
 if(roi<=0||years<=0)return{error:'ROI and years must be positive.'};
 return{value:roi**(1/years)-1};
}
export function preMoneyValuation(postMoneyValuation:number,newEquity:number):Result{
 if(postMoneyValuation<=0)return{error:'Post-money valuation must be positive.'};
 return{value:postMoneyValuation-newEquity};
}
export function fractionalOwnership(newEquity:number,postMoneyValuation:number):Result{
 if(postMoneyValuation<=0)return{error:'Post-money valuation must be positive.'};
 return{value:newEquity/postMoneyValuation};
}
export function probabilityWeightedValue(scenarios:{probability:number,value:number}[]):Result{
 const total=scenarios.reduce((sum,s)=>sum+s.probability,0);
 if(Math.abs(total-1)>0.001)return{error:'Scenario probabilities must sum to 100%.'};
 return{value:scenarios.reduce((sum,s)=>sum+s.probability*s.value,0)};
}

const num=(x:number)=>x.toFixed(2);
export function FinancialStatementForecastLab(){
 const[revenue,setRevenue]=useState(200),[cogs,setCogs]=useState(90),[sga,setSga]=useState(50),[da,setDa]=useState(20),[tax,setTax]=useState(25),[dWC,setDWC]=useState(4),[dLT,setDLT]=useState(6);
 const[assets,setAssets]=useState(12),[nonDebtLiab,setNonDebtLiab]=useState(5),[netIncome,setNetIncome]=useState(8),[dividends,setDividends]=useState(0);
 const[terminalFundamental,setTerminalFundamental]=useState(500),[multiple,setMultiple]=useState(4),[roi,setRoi]=useState(12),[years,setYears]=useState(6);
 const[postMoney,setPostMoney]=useState(166.7),[newEquity,setNewEquity]=useState(40);
 const[worst,setWorst]=useState(0),[base,setBase]=useState(252.4),[best,setBest]=useState(340),[pWorst,setPWorst]=useState(10),[pBase,setPBase]=useState(75),[pBest,setPBest]=useState(15);
 const fcff=disaggregatedFCFF(revenue,cogs,sga,da,tax/100,dWC,dLT);
 const finNeeds=financingNeeds(assets,nonDebtLiab,netIncome,dividends);
 const startUp=startUpValuation(terminalFundamental,multiple,roi);
 const irr=irrFromROI(roi,years);
 const preMoney=preMoneyValuation(postMoney,newEquity);
 const ownership=fractionalOwnership(newEquity,postMoney);
 const scenarios=[{probability:pWorst/100,value:worst},{probability:pBase/100,value:base},{probability:pBest/100,value:best}],weighted=probabilityWeightedValue(scenarios);
 return <section className="card mt-6" aria-labelledby="financial-statement-forecast-lab"><h2 id="financial-statement-forecast-lab">Financial Statement Forecast Lab</h2><p className="muted mt-2">Calculate LM8 disaggregated FCFF, financing needs, start-up/growth valuation via target ROI, and probability-weighted scenario value.</p>
 <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><label className="label">Revenue<input aria-label="Revenue" type="number" step="1" value={revenue} onChange={e=>setRevenue(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">COGS<input aria-label="COGS" type="number" step="1" value={cogs} onChange={e=>setCogs(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">SG&amp;A<input aria-label="SG&A" type="number" step="1" value={sga} onChange={e=>setSga(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">D&amp;A<input aria-label="Depreciation and amortization" type="number" step="1" value={da} onChange={e=>setDa(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Tax rate %<input aria-label="Tax rate percent" type="number" step="1" value={tax} onChange={e=>setTax(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Δ Working capital<input aria-label="Change in working capital" type="number" step="1" value={dWC} onChange={e=>setDWC(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Δ Net LT assets<input aria-label="Change in net long-term assets" type="number" step="1" value={dLT} onChange={e=>setDLT(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Disaggregated FCFF</dt><dd>{'value'in fcff?num(fcff.value):fcff.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Financing needs</h3><div className="mt-3 grid gap-3 sm:grid-cols-4"><label className="label">Δ Operating assets<input aria-label="Change in operating assets" type="number" step="1" value={assets} onChange={e=>setAssets(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Δ Non-debt liabilities<input aria-label="Change in non-debt liabilities" type="number" step="1" value={nonDebtLiab} onChange={e=>setNonDebtLiab(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Net income<input aria-label="Net income" type="number" step="1" value={netIncome} onChange={e=>setNetIncome(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Dividends<input aria-label="Dividends" type="number" step="1" value={dividends} onChange={e=>setDividends(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Financing needs</dt><dd>{num(finNeeds)}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Start-up / growth valuation via target ROI</h3><div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-6"><label className="label">Terminal fundamental<input aria-label="Terminal fundamental" type="number" step="1" value={terminalFundamental} onChange={e=>setTerminalFundamental(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Multiple<input aria-label="Terminal multiple" type="number" step="0.1" value={multiple} onChange={e=>setMultiple(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Target ROI (x)<input aria-label="Target ROI multiple" type="number" step="0.1" value={roi} onChange={e=>setRoi(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Years<input aria-label="Years to horizon" type="number" step="1" value={years} onChange={e=>setYears(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Post-money valuation<input aria-label="Post-money valuation" type="number" step="0.1" value={postMoney} onChange={e=>setPostMoney(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">New equity<input aria-label="New equity investment" type="number" step="0.1" value={newEquity} onChange={e=>setNewEquity(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite"><div className="stat-card"><dt>Intrinsic value</dt><dd>{'value'in startUp?num(startUp.value):startUp.error}</dd></div><div className="stat-card"><dt>Implied IRR</dt><dd>{'value'in irr?`${(irr.value*100).toFixed(1)}%`:irr.error}</dd></div><div className="stat-card"><dt>Pre-money valuation</dt><dd>{'value'in preMoney?num(preMoney.value):preMoney.error}</dd></div><div className="stat-card"><dt>Fractional ownership</dt><dd>{'value'in ownership?`${(ownership.value*100).toFixed(1)}%`:ownership.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Probability-weighted scenario value</h3><div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="label">Downside value / probability %<input aria-label="Downside value" type="number" step="0.1" value={worst} onChange={e=>setWorst(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/><input aria-label="Downside probability" type="number" step="1" value={pWorst} onChange={e=>setPWorst(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Base value / probability %<input aria-label="Base value" type="number" step="0.1" value={base} onChange={e=>setBase(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/><input aria-label="Base probability" type="number" step="1" value={pBase} onChange={e=>setPBase(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Optimistic value / probability %<input aria-label="Optimistic value" type="number" step="0.1" value={best} onChange={e=>setBest(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/><input aria-label="Optimistic probability" type="number" step="1" value={pBest} onChange={e=>setPBest(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div><dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Probability-weighted value</dt><dd>{'value'in weighted?num(weighted.value):weighted.error}</dd></div></dl>
 </section>;
}
