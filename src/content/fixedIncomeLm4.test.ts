import {describe,it,expect} from 'vitest';
import markdown from '../../public/content/fixed-income/04-fixed-income-markets-for-corporate-issuers.md?raw';
import questions from '../data/questions/fixed-income-04-fixed-income-markets-for-corporate-issuers.json';
import cards from '../data/flashcards/fixed-income-04-fixed-income-markets-for-corporate-issuers.json';
import formulas from '../data/formulas/fixed-income-04-fixed-income-markets-for-corporate-issuers.json';
import {getLesson,lessons} from './lessonManifest';
import {topics} from './curriculum';
import {fixedIncomeProgress,officialFixedIncomeModules} from './fixedIncomeCurriculum';
import {buildSearchIndex,matchSearch} from '../services/searchService';
import {defaultProgress,parseProgress} from '../services/progressService';
import type {Question,Flashcard,Formula} from '../data/types';
const id='fixed-income-04-fixed-income-markets-for-corporate-issuers';
describe('LM4 published learning integration',()=>{
 it('covers exact outcomes with the approved official bank allocation and all learning assets',()=>{for(const [i,outcome] of getLesson(id)!.officialLearningOutcomes!.entries()){expect(markdown).toContain(outcome);expect(questions.filter(q=>!q.supplementary&&q.officialLearningOutcome===outcome)).toHaveLength(i===1?20:10);expect(cards.filter(q=>!q.supplementary&&q.officialLearningOutcome===outcome)).toHaveLength(i===1?20:10)}expect(formulas).toHaveLength(4);expect(getLesson(id)?.formulaIds).toContain('ebit-interest-coverage-fsa-11');expect(markdown.match(/^### Worked example /gm)).toHaveLength(9);expect(markdown.match(/^### Exhibit /gm)).toHaveLength(4)});
 it('finds the lesson, questions, cards, formulas and lazy tool through repo search',()=>{const index=buildSearchIndex(topics,lessons.filter(l=>l.id===id),formulas as unknown as Formula[],cards as Flashcard[],{[id]:markdown},questions as unknown as Question[]);const found=matchSearch(index,'repo');for(const category of ['Lessons','Questions','Flashcards','Formulas','Tools'])expect(found.some(x=>x.category===category)).toBe(true)});
 it('reports five of nineteen and twelve of fifty-one without publishing later modules',()=>{expect(fixedIncomeProgress).toMatchObject({version:'1.11.5',verifiedModuleCount:5,verifiedLosCount:12,status:'partially-verified'});expect(officialFixedIncomeModules.slice(5).every(m=>m.studyLessonId===null&&m.status==='pending')).toBe(true)});
 it('retains old learner data and does not complete LM4 when publication changes',()=>{const old='fixed-income-03-fixed-income-issuance-and-trading',state={...defaultProgress(),completedLessons:[old,'quant-returns-01'],bookmarkedLessons:[old,id],notes:{[old]:'Retained',[id]:'Review margin denominators'}};const restored=parseProgress(JSON.stringify(state));expect(restored).toMatchObject(state);expect(restored.completedLessons).not.toContain(id)});
});
