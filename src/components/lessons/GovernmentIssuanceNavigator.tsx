import {useState} from 'react';
import {navigateGovernmentIssuance,type GovernmentIssuanceInput} from '../../services/governmentIssuanceService';
const initial:GovernmentIssuanceInput={issuer:'sovereign',fundingNeed:'cash-timing',stage:'announcement',seasoning:'latest',support:'none',pricing:'single'};
export function GovernmentIssuanceNavigator(){
 const [input,setInput]=useState(initial);
 const result=navigateGovernmentIssuance(input);
 const change=<K extends keyof GovernmentIssuanceInput>(key:K,value:GovernmentIssuanceInput[K])=>setInput(old=>({...old,[key]:value}));
 return <section className="card mt-6" aria-labelledby="government-navigator-title">
  <h2 id="government-navigator-title">Government issuance navigator</h2>
  <p className="muted mt-2">Compare repayment, funding, issuance and benchmark status using a stated hypothetical scenario.</p>
  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
   <label className="label">Issuer category<select className="mt-1 w-full rounded border p-2 dark:bg-slate-800" value={input.issuer} onChange={e=>change('issuer',e.target.value as GovernmentIssuanceInput['issuer'])}><option value="sovereign">Sovereign treasury</option><option value="local-go">Local / regional GO</option><option value="local-revenue">Local project revenue</option><option value="agency">Quasi-government agency</option><option value="supranational">Supranational organization</option><option value="corporate">Corporate comparison</option></select></label>
   <label className="label">Funding need<select className="mt-1 w-full rounded border p-2 dark:bg-slate-800" value={input.fundingNeed} onChange={e=>change('fundingNeed',e.target.value as GovernmentIssuanceInput['fundingNeed'])}><option value="cash-timing">Cash timing</option><option value="long-investment">Long-term investment</option><option value="refinancing">Refinancing</option></select></label>
   <label className="label">Market stage<select className="mt-1 w-full rounded border p-2 dark:bg-slate-800" value={input.stage} onChange={e=>change('stage',e.target.value as GovernmentIssuanceInput['stage'])}><option value="announcement">Announcement</option><option value="bidding">Bidding</option><option value="allocation">Allocation</option><option value="settlement">Settlement</option><option value="secondary">Secondary trading</option></select></label>
   <label className="label">Auction pricing<select className="mt-1 w-full rounded border p-2 dark:bg-slate-800" disabled={input.issuer!=='sovereign'} value={input.pricing} onChange={e=>change('pricing',e.target.value as GovernmentIssuanceInput['pricing'])}><option value="single">Single / uniform price</option><option value="multiple">Multiple / discriminatory price</option></select></label>
   <label className="label">Comparable sovereign issue<select className="mt-1 w-full rounded border p-2 dark:bg-slate-800" disabled={input.issuer!=='sovereign'} value={input.seasoning} onChange={e=>change('seasoning',e.target.value as GovernmentIssuanceInput['seasoning'])}><option value="latest">Latest issue</option><option value="older">Older issue</option></select></label>
   <label className="label">Documented support<select className="mt-1 w-full rounded border p-2 dark:bg-slate-800" value={input.support} onChange={e=>change('support',e.target.value as GovernmentIssuanceInput['support'])}><option value="none">None assumed</option><option value="implicit">Implicit expectation</option><option value="explicit">Explicit legal guarantee</option></select></label>
  </div>
  <div className="mt-5 space-y-3" role="status" aria-live="polite"><p><strong>Repayment:</strong> {result.repayment}</p><p><strong>Funding:</strong> {result.financing}</p><p><strong>Support:</strong> {result.support}</p><p><strong>Process:</strong> {result.process}</p><p><strong>Benchmark:</strong> {result.benchmark}</p></div>
  <p className="muted mt-4">{result.qualification} Auction pricing and issue seasoning controls apply to the sovereign scenario. Marginal bid ties need the auction's stated allocation rules.</p>
 </section>;
}
export default GovernmentIssuanceNavigator;
