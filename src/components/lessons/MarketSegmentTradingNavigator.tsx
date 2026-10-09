import {useState} from 'react';
import {creditRatings,initialMarketScenario,navigateMarket,type MarketScenario} from '../../services/marketSegmentTradingService';
export function MarketSegmentTradingNavigator(){
 const [scenario,setScenario]=useState(initialMarketScenario);
 const [years,setYears]=useState('5'),[size,setSize]=useState('300');
 const input={...scenario,remainingYears:years.trim()===''?NaN:Number(years),sizeMillions:size.trim()===''?NaN:Number(size)};
 let result:ReturnType<typeof navigateMarket>|undefined,error='';try{result=navigateMarket(input)}catch(e){error=e instanceof Error?e.message:'Invalid input.'}
 const select=(key:Exclude<keyof MarketScenario,'remainingYears'|'sizeMillions'|'emerging'|'esgPassed'>,label:string,options:readonly string[])=><label className="label" htmlFor={'market-'+key}>{label}<select id={'market-'+key} className="w-full rounded border p-2 dark:bg-slate-800" value={scenario[key]} onChange={e=>setScenario(s=>({...s,[key]:e.target.value}))}>{options.map(value=><option key={value} value={value}>{value}</option>)}</select></label>;
 return <section className="card"><h2>Market segment and trading navigator</h2><p className="muted mt-2">Hypothetical teaching screens, not live provider methodology. Amounts are in millions; maturity is remaining years. A fixed-rate rule is simplified; other real-index criteria may apply.</p><div className="mt-4 grid gap-3 sm:grid-cols-2">
 {select('issuer','Issuer sector',['sovereign','corporate','securitized'])}{select('rating','Credit rating',creditRatings)}
 <label className="label" htmlFor="market-years">Remaining maturity (years)<input id="market-years" className="w-full rounded border p-2 dark:bg-slate-800" type="number" min="0" step="0.1" value={years} onChange={e=>setYears(e.target.value)}/></label>
 <label className="label" htmlFor="market-size">Face amount (millions)<input id="market-size" className="w-full rounded border p-2 dark:bg-slate-800" type="number" min="0" value={size} onChange={e=>setSize(e.target.value)}/></label>
 {select('currency','Currency',['USD','EUR','other'])}{select('coupon','Coupon type',['fixed','zero','floating'])}{select('mandate','Investor horizon',['liquidity','liabilities','opportunistic'])}{select('stage','Market stage',['primary','secondary'])}
 {scenario.stage==='primary'&&select('placement','Primary transaction scenario',['underwritten','best-efforts','private','shelf','reopening'])}
 {select('profile','Hypothetical index',['aggregate','em-sovereign','sri-corporate'])}
 {scenario.profile==='em-sovereign'&&select('membership','Membership test',['entry','retention'])}
 <label className="label"><input type="checkbox" checked={scenario.emerging} onChange={e=>setScenario(s=>({...s,emerging:e.target.checked}))}/> Emerging-market issuer</label>
 <label className="label"><input type="checkbox" checked={scenario.esgPassed} onChange={e=>setScenario(s=>({...s,esgPassed:e.target.checked}))}/> Separate ESG and activity screens passed</label>
 </div>{error?<p role="alert" className="mt-4">{error}</p>:result&&<div aria-live="polite" className="mt-5"><p><strong>Segment:</strong> {scenario.issuer} · {result.credit} · {result.maturity}</p><p className="mt-2">{result.investor}</p><p className="mt-2">{result.process}</p><h3 className="mt-4">{result.eligible?'Eligible':'Not eligible'} under the hypothetical screen</h3><ul>{result.checks.map(c=><li key={c.label}>{c.passed?'Pass':'Fail'}: {c.label}</li>)}</ul><p className="muted mt-3">Short: up to 1 year; intermediate: above 1 through 10; long: above 10. This remaining-time convention does not change original-tenor classification.</p></div>}</section>;
}
