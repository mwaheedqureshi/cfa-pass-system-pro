import {describe,it,expect} from 'vitest';
import bank from '../data/questions/fixed-income-04-fixed-income-markets-for-corporate-issuers.json';
import type {Question} from '../data/types';
import {selectFixedIncomeLm4Chapter,fixedIncomeLm4Outcomes,fixedIncomeLm4ChapterAllocation} from './fixedIncomeLm4ChapterService';
const questions=bank as unknown as Question[];
describe('LM4 proportional chapter selection',()=>{
 it('draws twelve unique official items in the approved three/six/three balance',()=>{const draw=selectFixedIncomeLm4Chapter(questions,()=>.5);expect(draw).toHaveLength(12);expect(new Set(draw.map(q=>q.id)).size).toBe(12);expect(draw.every(q=>!q.supplementary&&q.officialModuleId==='FI-LM4')).toBe(true);expect(fixedIncomeLm4Outcomes.map(o=>draw.filter(q=>q.officialLearningOutcome===o).length)).toEqual(fixedIncomeLm4ChapterAllocation)});
 it('keeps the original bank unchanged and varies seeded draws',()=>{const original=JSON.stringify(questions);expect(selectFixedIncomeLm4Chapter(questions,()=>0).map(q=>q.id)).not.toEqual(selectFixedIncomeLm4Chapter(questions,()=>.99).map(q=>q.id));expect(JSON.stringify(questions)).toBe(original)});
 it('rejects insufficient official coverage despite supplementary items',()=>expect(()=>selectFixedIncomeLm4Chapter(questions.filter(q=>q.supplementary||q.officialLearningOutcome!==fixedIncomeLm4Outcomes[2]))).toThrow());
 it('rejects duplicate official IDs and unknown official outcomes',()=>{expect(()=>selectFixedIncomeLm4Chapter([...questions,questions[0]])).toThrow();expect(()=>selectFixedIncomeLm4Chapter([{...questions[0],officialLearningOutcome:'unknown'},...questions.slice(1)])).toThrow()});
 it.each([-1,1,NaN,Infinity])('rejects invalid random stream %s',value=>expect(()=>selectFixedIncomeLm4Chapter(questions,()=>value)).toThrow());
});
