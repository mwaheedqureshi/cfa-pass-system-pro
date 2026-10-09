import {describe,it,expect} from 'vitest';
import bank from '../data/questions/fixed-income-01-fixed-income-instrument-features.json';
import type {Question} from '../data/types';
import {selectFixedIncomeLm1Chapter} from './fixedIncomeChapterService';
const questions=bank as unknown as Question[];
describe('LM1 chapter blueprint',()=>{
 it('draws 12 unique official questions, six per outcome',()=>{
  for(const sample of [0,0.25,0.5,0.99]){
   const draw=selectFixedIncomeLm1Chapter(questions,()=>sample);
   expect(draw).toHaveLength(12);expect(new Set(draw.map(q=>q.id)).size).toBe(12);
   expect(draw.every(q=>!q.supplementary)).toBe(true);
   for(const outcome of new Set(draw.map(q=>q.officialLearningOutcome)))expect(draw.filter(q=>q.officialLearningOutcome===outcome)).toHaveLength(6);
  }
 });
 it('is reproducible and does not mutate the bank',()=>{
  const copy=JSON.stringify(questions);
  expect(selectFixedIncomeLm1Chapter(questions,()=>0.4)).toEqual(selectFixedIncomeLm1Chapter(questions,()=>0.4));
  expect(JSON.stringify(questions)).toBe(copy);
 });
 it('rejects missing coverage, duplicates and invalid random values',()=>{
  expect(()=>selectFixedIncomeLm1Chapter(questions.slice(0,16))).toThrow();
  expect(()=>selectFixedIncomeLm1Chapter([...questions,questions[0]])).toThrow();
  expect(()=>selectFixedIncomeLm1Chapter(questions,()=>1)).toThrow();
  expect(()=>selectFixedIncomeLm1Chapter(questions.filter(q=>q.officialLearningOutcome===questions[0].officialLearningOutcome||q.id==='fi-lm1-q-017'))).toThrow();
 });
});
