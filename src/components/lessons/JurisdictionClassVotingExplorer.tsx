import {useState} from 'react';

export type AccessRoute='direct'|'sponsored-dr'|'unsponsored-dr'|'dual-listing';
export type VotingStage='materials'|'eligibility'|'research'|'instruction'|'count';

export const accessRoutes:Record<AccessRoute,{label:string;holding:string;votes:string;friction:string;warning:string}>={
 direct:{label:'Direct foreign share',holding:'Share in the issuer’s home market',votes:'Investor has the share’s voting rights, subject to local rules',friction:'Local custody, settlement, tax, hours, currency, and disclosure',warning:'Direct access does not eliminate jurisdiction or currency risk.'},
 'sponsored-dr':{label:'Sponsored depositary receipt',holding:'Host-market receipt backed by foreign shares',votes:'Receipt investor normally receives underlying shareholder rights',friction:'Domestic-market access with program and ratio terms',warning:'Local trading does not remove underlying currency and issuer exposure.'},
 'unsponsored-dr':{label:'Unsponsored depositary receipt',holding:'Receipt created without issuer participation',votes:'Depositary bank retains underlying voting rights',friction:'Domestic access but fewer investor rights and lower reporting requirements',warning:'Do not assume every DR passes votes through to its investors.'},
 'dual-listing':{label:'Dual-listed share',holding:'Same share traded in two or more markets',votes:'Rights follow the share class, not the number of venues',friction:'Multiple venues, currencies, hours, and regulatory settings',warning:'A dual listing is not a dual-class structure.'}
};

export const votingStages:Record<VotingStage,{label:string;actors:string;output:string}>={
 materials:{label:'1. Prepare materials',actors:'Management and board',output:'Agenda, proposals, recommendations, rationales, and deadlines'},
 eligibility:{label:'2. Confirm eligibility',actors:'Securities depository and custodian',output:'Registered positions linked to beneficial owners as of the record date'},
 research:{label:'3. Research proposals',actors:'Asset owner/manager, often assisted by a proxy advisor',output:'Analysis and recommendations tested against the investor’s own policy'},
 instruction:{label:'4. Submit instruction',actors:'Beneficial owner or delegated asset manager via voting service/custodian',output:'A timely vote instruction, usually earlier for proxy voting'},
 count:{label:'5. Count results',actors:'Tabulator or registrar',output:'Recorded and certified voting results for the meeting'}
};

export function votingControl(economicShares:number,votesPerShare:number,otherVotes:number){
 const controlled=economicShares*votesPerShare,total=controlled+otherVotes;
 return total>0?controlled/total:0;
}

export function JurisdictionClassVotingExplorer(){
 const[route,setRoute]=useState<AccessRoute>('sponsored-dr');
 const[stage,setStage]=useState<VotingStage>('materials');
 const[shares,setShares]=useState(8);
 const[votes,setVotes]=useState(10);
 const[otherVotes,setOtherVotes]=useState(40);
 const control=votingControl(shares,votes,otherVotes);
 const profile=accessRoutes[route],step=votingStages[stage];
 return <section className="card mt-6" aria-labelledby="jurisdiction-class-voting-explorer"><h2 id="jurisdiction-class-voting-explorer">Jurisdiction, Class, and Voting Explorer</h2><p className="muted mt-2">Trace cross-border access, unequal class votes, and each participant’s place in a proxy-voting chain.</p><div className="mt-4 grid gap-4 lg:grid-cols-2"><div><label className="label">Access route<select aria-label="Equity access route" className="mt-1 w-full rounded-lg border bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800" value={route} onChange={event=>setRoute(event.target.value as AccessRoute)}>{Object.entries(accessRoutes).map(([value,item])=><option key={value} value={value}>{item.label}</option>)}</select></label><dl className="mt-3 space-y-2 text-sm"><div><dt className="font-semibold">Holding</dt><dd>{profile.holding}</dd></div><div><dt className="font-semibold">Voting</dt><dd>{profile.votes}</dd></div><div><dt className="font-semibold">Operational profile</dt><dd>{profile.friction}</dd></div></dl><p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm dark:bg-amber-950"><strong>Exam warning:</strong> {profile.warning}</p></div><div><h3>Dual-class control scenario</h3><div className="mt-2 grid grid-cols-3 gap-2"><label className="label">Insider shares<input aria-label="Insider shares" className="mt-1 w-full rounded-lg border px-2 py-2 dark:border-slate-600 dark:bg-slate-800" type="number" min="0" value={shares} onChange={e=>setShares(Math.max(0,Number(e.target.value)))}/></label><label className="label">Votes/share<input aria-label="Votes per insider share" className="mt-1 w-full rounded-lg border px-2 py-2 dark:border-slate-600 dark:bg-slate-800" type="number" min="0" value={votes} onChange={e=>setVotes(Math.max(0,Number(e.target.value)))}/></label><label className="label">Other votes<input aria-label="Other shareholder votes" className="mt-1 w-full rounded-lg border px-2 py-2 dark:border-slate-600 dark:bg-slate-800" type="number" min="0" value={otherVotes} onChange={e=>setOtherVotes(Math.max(0,Number(e.target.value)))}/></label></div><p className="mt-3 rounded-lg bg-blue-50 p-3 dark:bg-blue-950" aria-live="polite">Insider voting control: <strong>{(control*100).toFixed(1)}%</strong>. {control>.5?'The class provides majority voting control.':'The class does not provide majority voting control.'}</p></div></div><div className="mt-5"><label className="label">Voting-process stage<select aria-label="Voting process stage" className="mt-1 w-full max-w-lg rounded-lg border bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800" value={stage} onChange={event=>setStage(event.target.value as VotingStage)}>{Object.entries(votingStages).map(([value,item])=><option key={value} value={value}>{item.label}</option>)}</select></label><div className="mt-3 grid gap-3 sm:grid-cols-2"><p className="rounded-lg border p-3 text-sm dark:border-slate-700"><strong>Responsible participants:</strong><br/>{step.actors}</p><p className="rounded-lg border p-3 text-sm dark:border-slate-700"><strong>Stage output:</strong><br/>{step.output}</p></div></div></section>;
}
