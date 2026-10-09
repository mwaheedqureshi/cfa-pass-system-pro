import {useEffect,useState} from 'react';
export function useFixedIncomeBank<T>(loader:()=>Promise<T[]>){
 const[items,setItems]=useState<T[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[attempt,setAttempt]=useState(0);
 useEffect(()=>{let active=true;loader().then(data=>{if(active){setItems(data);setLoading(false)}}).catch(()=>{if(active){setError('Unable to load learning content. Retry to continue.');setLoading(false)}});return()=>{active=false}},[loader,attempt]);
 return{items,loading,error,retry:()=>{setLoading(true);setError('');setAttempt(a=>a+1)}};
}
