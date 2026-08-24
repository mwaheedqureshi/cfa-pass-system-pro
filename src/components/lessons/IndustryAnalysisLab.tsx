import {useState} from 'react';

type Result={value:number}|{error:string};
export function roic(nopat:number,beginningCapital:number,endingCapital:number):Result{
 const avg=(beginningCapital+endingCapital)/2;
 if(avg<=0)return{error:'Average invested capital must be positive.'};
 return{value:nopat/avg};
}
export function hhi(shares:number[]):Result{
 const valid=shares.filter(s=>s>0);
 if(valid.length===0)return{error:'Enter at least one positive market share.'};
 if(shares.some(s=>s<0))return{error:'Market shares cannot be negative.'};
 return{value:valid.reduce((sum,s)=>sum+s*s,0)};
}
export function hhiConcentration(value:number):string{
 if(value<1000)return'Unconcentrated';
 if(value<=1800)return'Moderately concentrated';
 return'Highly concentrated';
}

const num=(x:number)=>x.toFixed(2);
export function IndustryAnalysisLab(){
 const[nopat,setNopat]=useState(45),[begCap,setBegCap]=useState(300),[endCap,setEndCap]=useState(340),[wacc,setWacc]=useState(9.5);
 const[s1,setS1]=useState(30),[s2,setS2]=useState(25),[s3,setS3]=useState(20),[s4,setS4]=useState(15),[s5,setS5]=useState(10);
 const roicResult=roic(nopat,begCap,endCap);
 const spread='value'in roicResult?roicResult.value*100-wacc:null;
 const hhiResult=hhi([s1,s2,s3,s4,s5]);
 return <section className="card mt-6" aria-labelledby="industry-analysis-lab"><h2 id="industry-analysis-lab">Industry Analysis Lab</h2><p className="muted mt-2">Calculate LM9 return on invested capital versus WACC and the Herfindahl-Hirschman Index for up to five industry participants.</p>
 <h3 className="mt-4 text-sm font-semibold">ROIC vs. WACC</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><label className="label">NOPAT<input aria-label="Net operating profit after tax" type="number" step="1" value={nopat} onChange={e=>setNopat(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Beginning invested capital<input aria-label="Beginning invested capital" type="number" step="1" value={begCap} onChange={e=>setBegCap(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Ending invested capital<input aria-label="Ending invested capital" type="number" step="1" value={endCap} onChange={e=>setEndCap(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">WACC %<input aria-label="WACC percent" type="number" step="0.1" value={wacc} onChange={e=>setWacc(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3 grid gap-2 sm:grid-cols-2" aria-live="polite"><div className="stat-card"><dt>ROIC</dt><dd>{'value'in roicResult?`${(roicResult.value*100).toFixed(2)}%`:roicResult.error}</dd></div><div className="stat-card"><dt>ROIC - WACC spread</dt><dd>{spread===null?'—':`${spread.toFixed(2)} pp`}</dd></div></dl>
 <h3 className="mt-6 text-sm font-semibold">Herfindahl-Hirschman Index</h3>
 <div className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-5"><label className="label">Share 1 %<input aria-label="Market share 1 percent" type="number" step="1" value={s1} onChange={e=>setS1(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Share 2 %<input aria-label="Market share 2 percent" type="number" step="1" value={s2} onChange={e=>setS2(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Share 3 %<input aria-label="Market share 3 percent" type="number" step="1" value={s3} onChange={e=>setS3(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Share 4 %<input aria-label="Market share 4 percent" type="number" step="1" value={s4} onChange={e=>setS4(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label><label className="label">Share 5 %<input aria-label="Market share 5 percent" type="number" step="1" value={s5} onChange={e=>setS5(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-2 py-2 dark:bg-slate-800"/></label></div>
 <dl className="mt-3 grid gap-2 sm:grid-cols-2" aria-live="polite"><div className="stat-card"><dt>HHI</dt><dd>{'value'in hhiResult?num(hhiResult.value):hhiResult.error}</dd></div><div className="stat-card"><dt>Concentration</dt><dd>{'value'in hhiResult?hhiConcentration(hhiResult.value):'—'}</dd></div></dl>
 </section>;
}
