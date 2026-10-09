export function BankLoading({error,retry}:{error:string;retry:()=>void}){
 return error?<div role="alert" className="card"><p>{error}</p><button className="btn mt-3" onClick={retry}>Retry loading content</button></div>:<p role="status" className="card">Loading learning content…</p>;
}
