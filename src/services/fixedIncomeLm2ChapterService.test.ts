import {describe,it,expect} from 'vitest';
import bank from '../data/questions/fixed-income-02-fixed-income-cash-flows-and-types.json';
import type {Question} from '../data/types';
import {selectFixedIncomeLm2Chapter} from './fixedIncomeLm2ChapterService';
const questions=bank as unknown as Question[];
describe('LM2 weighted chapter selection',()=>{
 it('draws 12 unique official items in the approved 9/3 LOS balance',()=>{const draw=selectFixedIncomeLm2Chapter(questions,()=>0.5);expect(draw).toHaveLength(12);expect(new Set(draw.map(q=>q.id)).size).toBe(12);expect(draw.every(q=>!q.supplementary)).toBe(true);expect(draw.filter(q=>q.officialLearningOutcome===questions[0].officialLearningOutcome)).toHaveLength(9)});
 it('does not mutate banks and varies the selection with the random stream',()=>{const original=JSON.stringify(questions);expect(selectFixedIncomeLm2Chapter(questions,()=>0).map(q=>q.id)).not.toEqual(selectFixedIncomeLm2Chapter(questions,()=>0.99).map(q=>q.id));expect(JSON.stringify(questions)).toBe(original)});
 it('rejects missing outcomes and duplicate IDs',()=>{expect(()=>selectFixedIncomeLm2Chapter(questions.slice(0,30))).toThrow();expect(()=>selectFixedIncomeLm2Chapter([...questions,questions[0]])).toThrow()});
 it.each([-1,1,NaN,Infinity])('rejects invalid randomness %s',value=>expect(()=>selectFixedIncomeLm2Chapter(questions,()=>value)).toThrow());
});
