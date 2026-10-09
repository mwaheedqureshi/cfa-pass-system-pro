import {act,renderHook,waitFor} from '@testing-library/react';
import {describe,it,expect,vi} from 'vitest';
import {useFixedIncomeBank} from './useFixedIncomeBank';
describe('asynchronous Fixed Income bank loading',()=>{
 it('waits for complete data rather than exposing an empty ready bank',async()=>{let resolve!:(data:string[])=>void;const loader=()=>new Promise<string[]>(r=>{resolve=r});const view=renderHook(()=>useFixedIncomeBank(loader));expect(view.result.current.loading).toBe(true);await act(async()=>resolve(['retained-id']));expect(view.result.current.items).toEqual(['retained-id']);expect(view.result.current.loading).toBe(false)});
 it('handles failure and retries without dropping stable item IDs',async()=>{const loader=vi.fn<()=>Promise<string[]>>().mockRejectedValueOnce(new Error('chunk unavailable')).mockResolvedValueOnce(['fi-lm1-q-001']);const view=renderHook(()=>useFixedIncomeBank(loader));await waitFor(()=>expect(view.result.current.error).toContain('Retry'));act(()=>view.result.current.retry());await waitFor(()=>expect(view.result.current.items).toEqual(['fi-lm1-q-001']));expect(view.result.current.error).toBe('')});
 it('ignores resolution after unmount',async()=>{let resolve!:(data:string[])=>void;const loader=()=>new Promise<string[]>(r=>{resolve=r});const view=renderHook(()=>useFixedIncomeBank(loader));view.unmount();await act(async()=>resolve(['late']));expect(view.result.current.items).toEqual([])});
});
