import {useState} from 'react';

type Result={value:number}|{error:string};
export function impliedLongRunGrowthRate(price:number,explicitFcfe:number[],requiredReturn:number,terminalYearFcfe:number):Result{
 if(price<=0)return{error:'Price must be positive.'};
 if(requiredReturn<=0)return{error:'Required return must be positive.'};
 if(explicitFcfe.length===0)return{error:'Enter at least one year of explicit FCFE.'};
 if(terminalYearFcfe<=0)return{error:'Terminal-year FCFE must be positive.'};
 const n=explicitFcfe.length;
 const pvSum=explicitFcfe.reduce((sum,cf,i)=>sum+cf/Math.pow(1+requiredReturn,i+1),0);
 const bracket=price-pvSum;
 if(bracket<=0)return{error:'Price must exceed the present value of the explicit FCFE forecast.'};
 const factor=Math.pow(1+requiredReturn,n);
 const secondTerm=terminalYearFcfe/(factor*bracket);
 return{value:requiredReturn-secondTerm};
}
export function expectedAppreciation(currentPrice:number,targetPrice:number):Result{
 if(currentPrice<=0)return{error:'Current price must be positive.'};
 return{value:(targetPrice-currentPrice)/currentPrice};
}

const num=(x:number)=>x.toFixed(2);
export function AnalystResearchLab(){
 const[price,setPrice]=useState(20000),[re,setRe]=useState(10),[terminalFcfe,setTerminalFcfe]=useState(950);
 const[fcfeText,setFcfeText]=useState('400, 600, 900');
 const[currentPrice,setCurrentPrice]=useState(50),[targetPrice,setTargetPrice]=useState(55);
 const explicitFcfe=fcfeText.split(',').map(x=>Number(x.trim())).filter(x=>!Number.isNaN(x));
 const growth=impliedLongRunGrowthRate(price,explicitFcfe,re/100,terminalFcfe);
 const appreciation=expectedAppreciation(currentPrice,targetPrice);
 return <section className="card mt-6" aria-labelledby="analyst-research-lab"><h2 id="analyst-research-lab">Analyst Research Lab</h2><p className="muted mt-2">Solve for the LM11 market-implied long-run FCFE growth rate, and calculate expected one-year price appreciation for a recommendation.</p>
 <h3 className="mt-4 text-sm font-semibold">Market-Implied Long-Run Growth Rate</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><label className="label">Current price (market cap)<input aria-label="Current market capitalization of equity" type="number" step="1" value={price} onChange={e=>setPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Required return on equity %<input aria-label="Required return on equity percent" type="number" step="0.1" value={re} onChange={e=>setRe(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Explicit FCFE (comma-separated)<input aria-label="Explicit FCFE forecast, comma separated" type="text" value={fcfeText} onChange={e=>setFcfeText(e.target.value)} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Terminal-year FCFE<input aria-label="Terminal year FCFE" type="number" step="1" value={terminalFcfe} onChange={e=>setTerminalFcfe(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Implied long-run growth rate</dt><dd>{'value'in growth?`${(growth.value*100).toFixed(2)}%`:growth.error}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Expected One-Year Appreciation</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="label">Current price<input aria-label="Current share price" type="number" step="0.01" value={currentPrice} onChange={e=>setCurrentPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Target price<input aria-label="Target price" type="number" step="0.01" value={targetPrice} onChange={e=>setTargetPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3" aria-live="polite"><div className="stat-card max-w-xs"><dt>Expected appreciation</dt><dd>{'value'in appreciation?`${(appreciation.value*100).toFixed(2)}%`:appreciation.error}</dd></div></dl>
 <p className="muted mt-2 text-xs">Defaults reproduce Worked example 7: a 10% required return, FCFE of 400/600/900, a terminal-year FCFE of 950, and a price of 20,000 imply a {num(6.13)}% long-run growth rate.</p>
 </section>;
}
