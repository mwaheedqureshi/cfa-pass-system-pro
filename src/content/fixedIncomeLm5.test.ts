import {describe,it,expect} from 'vitest';
import markdown from '../../public/content/fixed-income/05-fixed-income-markets-for-government-issuers.md?raw';
import questions from '../data/questions/fixed-income-05-fixed-income-markets-for-government-issuers.json';
import cards from '../data/flashcards/fixed-income-05-fixed-income-markets-for-government-issuers.json';
import {getLesson,lessons} from './lessonManifest';
import {topics} from './curriculum';
import {fixedIncomeProgress,officialFixedIncomeModules} from './fixedIncomeCurriculum';
import {buildSearchIndex,matchSearch} from '../services/searchService';
import {defaultProgress,parseProgress} from '../services/progressService';
import type {Question,Flashcard} from '../data/types';
const id='fixed-income-05-fixed-income-markets-for-government-issuers';
describe('LM5 publication and learner integrations',()=>{
 it('covers both exact outcomes with approved banks, examples and exhibits without formula padding',()=>{for(const o of getLesson(id)!.officialLearningOutcomes!){expect(markdown).toContain(o);expect(questions.filter(q=>q.officialLearningOutcome===o&&!q.supplementary)).toHaveLength(15);expect(cards.filter(c=>c.officialLearningOutcome===o&&c.supplementary)).toHaveLength(4)}expect(getLesson(id)?.formulaIds).toEqual([]);expect(markdown.match(/^### Worked example /gm)).toHaveLength(5);expect(markdown.match(/^### Exhibit /gm)).toHaveLength(2)});
 it('finds lesson, question, recall card and lazy tool through auction search',()=>{const index=buildSearchIndex(topics,lessons.filter(l=>l.id===id),[],cards as Flashcard[],{[id]:markdown},questions as unknown as Question[]);const found=matchSearch(index,'auction');for(const category of ['Lessons','Questions','Flashcards','Tools'])expect(found.some(r=>r.category===category)).toBe(true)});
 it('publishes five modules and twelve LOS while later modules remain pending',()=>{expect(fixedIncomeProgress).toMatchObject({version:'1.11.5',verifiedModuleCount:5,verifiedLosCount:12,status:'partially-verified'});expect(officialFixedIncomeModules.slice(5).every(m=>m.studyLessonId===null&&m.status==='pending')).toBe(true)});
 it('preserves notes, bookmarks and previous completion without completing LM5 automatically',()=>{const old='fixed-income-04-fixed-income-markets-for-corporate-issuers',state={...defaultProgress(),completedLessons:[old,'quant-returns-01'],bookmarkedLessons:[old,id],notes:{[old]:'Repo note',[id]:'Check repayment promise'}};const restored=parseProgress(JSON.stringify(state));expect(restored).toMatchObject(state);expect(restored.completedLessons).not.toContain(id)});
});
