import {useState} from 'react';
import {classifyInstrument,defaultInstrumentInput,instrumentChoices,type InstrumentInput} from '../../services/fixedIncomeInstrumentService';

export function InstrumentCovenantClassifier(){
 const [input,setInput]=useState<InstrumentInput>(defaultInstrumentInput);
 let output:ReturnType<typeof classifyInstrument>|undefined,error='';
 try{output=classifyInstrument(input)}catch(value){error=value instanceof Error?value.message:'Invalid inputs'}
 const labels={issuer:'Issuer',coupon:'Coupon type',seniority:'Seniority',repayment:'Primary repayment source',option:'Embedded right',covenant:'Covenant action'};
 return <section className="card" aria-labelledby="instrument-classifier"><h2 id="instrument-classifier">Instrument and covenant classifier</h2><p className="muted mt-2">Explore the payment claim and the covenant’s substance. This uses LM1 categories; consult the actual indenture for exceptions.</p><div className="mt-4 grid gap-3 sm:grid-cols-2">
 {Object.entries(instrumentChoices).map(([key,values])=><label className="label" key={key}>{labels[key as keyof typeof labels]}<select className="mt-1 w-full rounded border p-2 dark:bg-slate-800" value={input[key as keyof typeof instrumentChoices]} onChange={e=>setInput({...input,[key]:e.target.value})}>{values.map(value=><option key={value} value={value}>{value.replaceAll('-',' ')}</option>)}</select></label>)}
 <label className="label">Perpetual bond<input type="checkbox" checked={input.originalYears===null} onChange={e=>setInput({...input,originalYears:e.target.checked?null:3,remainingYears:e.target.checked?null:2})}/></label>
 {input.originalYears!==null&&(['originalYears','remainingYears'] as const).map(key=><label className="label" key={key}>{key==='originalYears'?'Original tenor (years)':'Remaining tenor (years)'}<input className="mt-1 w-full rounded border p-2 dark:bg-slate-800" type="number" min={key==='originalYears'?0.01:0} step="any" value={Number.isNaN(input[key])?'':input[key]??''} onChange={e=>setInput({...input,[key]:e.target.value===''?NaN:Number(e.target.value)})}/></label>)}
 </div><div className="mt-4" aria-live="polite">{error?<p role="alert">{error}</p>:output&&<><dl className="grid gap-2">{(['market','maturity','coupon','priority','repayment','option'] as const).map(key=><div key={key}><dt className="font-bold capitalize">{key}</dt><dd>{output[key]}</dd></div>)}<div><dt className="font-bold">Covenant: {output.covenant.classification}</dt><dd>{output.covenant.reason}</dd></div></dl>{output.warnings.map(message=><p key={message} className="mt-2">Review needed: {message}</p>)}</>}</div></section>;
}
