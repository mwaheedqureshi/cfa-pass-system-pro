import {describe,it,expect} from 'vitest';
import bank from '../data/questions/fixed-income-05-fixed-income-markets-for-government-issuers.json';
import type {Question} from '../data/types';
import {selectFixedIncomeLm5Chapter,fixedIncomeLm5Outcomes,fixedIncomeLm5ChapterAllocation} from './fixedIncomeLm5ChapterService';
const questions=bank as unknown as Question[];
describe('LM5 proportional chapter selection',()=>{
 it('draws twelve unique official items in the approved six/six balance',()=>{const draw=selectFixedIncomeLm5Chapter(questions,()=>.5);expect(draw).toHaveLength(12);expect(new Set(draw.map(q=>q.id)).size).toBe(12);expect(draw.every(q=>!q.supplementary&&q.officialModuleId==='FI-LM5')).toBe(true);expect(fixedIncomeLm5Outcomes.map(o=>draw.filter(q=>q.officialLearningOutcome===o).length)).toEqual(fixedIncomeLm5ChapterAllocation)});
 it('keeps the original bank unchanged and varies seeded draws',()=>{const original=JSON.stringify(questions);expect(selectFixedIncomeLm5Chapter(questions,()=>0).map(q=>q.id)).not.toEqual(selectFixedIncomeLm5Chapter(questions,()=>.99).map(q=>q.id));expect(JSON.stringify(questions)).toBe(original)});
 it('rejects insufficient official coverage despite supplementary items',()=>expect(()=>selectFixedIncomeLm5Chapter(questions.filter(q=>q.supplementary||q.officialLearningOutcome!==fixedIncomeLm5Outcomes[1]))).toThrow());
 it('rejects duplicate official IDs and unknown official outcomes',()=>{expect(()=>selectFixedIncomeLm5Chapter([...questions,questions[0]])).toThrow();expect(()=>selectFixedIncomeLm5Chapter([{...questions[0],officialLearningOutcome:'unknown'},...questions.slice(1)])).toThrow()});
 it.each([-1,1,NaN,Infinity])('rejects invalid random stream %s',value=>expect(()=>selectFixedIncomeLm5Chapter(questions,()=>value)).toThrow());
});
