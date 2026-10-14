import {describe,it,expect} from 'vitest';
import markdown from '../../public/content/fixed-income/01-fixed-income-instrument-features.md?raw';
import {officialFixedIncomeModules,fixedIncomeLessonIds,fixedIncomeProgress} from './fixedIncomeCurriculum';
import {getLesson,lessons} from './lessonManifest';
import {getTopic,topics} from './curriculum';
import bank from '../data/questions/fixed-income-01-fixed-income-instrument-features.json';
import recall from '../data/flashcards/fixed-income-01-fixed-income-instrument-features.json';
import type {Question,Flashcard} from '../data/types';
import {buildSearchIndex,matchSearch} from '../services/searchService';
import {defaultProgress,parseProgress} from '../services/progressService';
const id='fixed-income-01-fixed-income-instrument-features';
describe('Fixed Income LM1 publication and integration',()=>{
 it('preserves LM1 while publishing LM2–LM5 and leaving 14 modules pending',()=>{
  expect(officialFixedIncomeModules).toHaveLength(19);expect(fixedIncomeLessonIds).toEqual([id,'fixed-income-02-fixed-income-cash-flows-and-types','fixed-income-03-fixed-income-issuance-and-trading','fixed-income-04-fixed-income-markets-for-corporate-issuers','fixed-income-05-fixed-income-markets-for-government-issuers']);
  expect(officialFixedIncomeModules.slice(5).every(m=>m.status==='pending'&&m.studyLessonId===null)).toBe(true);
  expect(fixedIncomeProgress.verifiedLosCount).toBe(12);expect(fixedIncomeProgress.status).toBe('partially-verified');
  expect(lessons.filter(l=>l.topicId==='fixed-income').map(l=>l.id)).toEqual([id,'fixed-income-02-fixed-income-cash-flows-and-types','fixed-income-03-fixed-income-issuance-and-trading','fixed-income-04-fixed-income-markets-for-corporate-issuers','fixed-income-05-fixed-income-markets-for-government-issuers']);
  expect(getTopic('fixed-income')?.status).toBe('available');expect(getLesson(id)?.formulaIds).toEqual([]);
 });
 it('finds lesson, question, card and tool through covenant search',()=>{
  const index=buildSearchIndex(topics,lessons.filter(l=>l.id===id),[],recall as Flashcard[],{[id]:markdown},bank as unknown as Question[]);
  const found=matchSearch(index,'negative pledge');
  for(const category of ['Lessons','Questions','Flashcards','Tools'])expect(found.some(item=>item.category===category)).toBe(true);
  expect(found.filter(item=>item.to.includes(id)).length).toBeGreaterThan(3);
 });
 it('preserves completion, notes and bookmarks alongside frozen lessons',()=>{
  const state={...defaultProgress(),completedLessons:['quant-returns-01',id],bookmarkedLessons:[id],notes:{[id]:'Check collateral restrictions','quant-returns-01':'Retained note'}};
  expect(parseProgress(JSON.stringify(state))).toMatchObject(state);
 });
 it('has complete balanced banks with separate original recall prompts',()=>{
  expect(bank.filter(q=>!q.supplementary)).toHaveLength(32);expect(recall.filter(c=>!c.supplementary)).toHaveLength(32);
  for(const outcome of getLesson(id)?.officialLearningOutcomes??[])expect(bank.filter(q=>!q.supplementary&&q.officialLearningOutcome===outcome)).toHaveLength(16);
  expect(new Set(bank.map(q=>q.stem)).size).toBe(40);expect(new Set(recall.map(c=>c.front)).size).toBe(40);
  expect(recall.some(c=>bank.some(q=>q.stem===c.front))).toBe(false);
 });
});
