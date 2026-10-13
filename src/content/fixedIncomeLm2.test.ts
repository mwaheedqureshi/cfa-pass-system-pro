import {describe,it,expect} from 'vitest';
import markdown from '../../public/content/fixed-income/02-fixed-income-cash-flows-and-types.md?raw';
import {getLesson,lessons} from './lessonManifest';
import {getTopic,topics} from './curriculum';
import bank from '../data/questions/fixed-income-02-fixed-income-cash-flows-and-types.json';
import cards from '../data/flashcards/fixed-income-02-fixed-income-cash-flows-and-types.json';
import formulas from '../data/formulas/fixed-income-02-fixed-income-cash-flows-and-types.json';
import type {Question,Flashcard,Formula} from '../data/types';
import {buildSearchIndex,matchSearch} from '../services/searchService';
import {defaultProgress,parseProgress} from '../services/progressService';
const id='fixed-income-02-fixed-income-cash-flows-and-types';
describe('LM2 source-scoped integration',()=>{
 it('covers the two outcomes with 30/10 official items and 7/3 supplementary items',()=>{
  const outcomes=getLesson(id)!.officialLearningOutcomes!;
  expect(getTopic('fixed-income')?.lessonCount).toBe(4);
  for(const [index,outcome] of outcomes.entries()){
   expect(bank.filter(q=>!q.supplementary&&q.officialLearningOutcome===outcome)).toHaveLength(index===0?30:10);
   expect(cards.filter(q=>!q.supplementary&&q.officialLearningOutcome===outcome)).toHaveLength(index===0?30:10);
   expect(bank.filter(q=>q.supplementary&&q.officialLearningOutcome===outcome)).toHaveLength(index===0?7:3);
  }
  expect(getLesson(id)?.formulaIds).toContain('loan-payment-04');expect(formulas).toHaveLength(3);
  expect(markdown.match(/^### Worked example /gm)).toHaveLength(10);expect(markdown.match(/^### Exhibit /gm)).toHaveLength(4);
 });
 it('finds published content and the lazy tool in search',()=>{
  const index=buildSearchIndex(topics,lessons.filter(l=>l.id===id),formulas as unknown as Formula[],cards as Flashcard[],{[id]:markdown},bank as unknown as Question[]);
  const found=matchSearch(index,'conversion');
  for(const category of ['Lessons','Questions','Flashcards','Formulas','Tools'])expect(found.some(item=>item.category===category)).toBe(true);
 });
 it('preserves old notes, bookmarks and completion without marking newly published LM2 complete',()=>{
  const old='fixed-income-01-fixed-income-instrument-features',state={...defaultProgress(),completedLessons:['quant-returns-01',old],bookmarkedLessons:[old,id],notes:{[old]:'Keep prior note',[id]:'Read balloon terms'}};
  const restored=parseProgress(JSON.stringify(state));expect(restored).toMatchObject(state);expect(restored.completedLessons).not.toContain(id);
 });
});
