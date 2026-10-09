import {describe,it,expect} from 'vitest';
import markdown from '../../public/content/fixed-income/03-fixed-income-issuance-and-trading.md?raw';
import bank from '../data/questions/fixed-income-03-fixed-income-issuance-and-trading.json';
import cards from '../data/flashcards/fixed-income-03-fixed-income-issuance-and-trading.json';
import {getLesson,lessons} from './lessonManifest';
import {topics} from './curriculum';
import {buildSearchIndex,matchSearch} from '../services/searchService';
import {defaultProgress,parseProgress} from '../services/progressService';
import type {Question,Flashcard} from '../data/types';
const id='fixed-income-03-fixed-income-issuance-and-trading';
describe('LM3 publication',()=>{
 it('has all exact outcomes, twelve official and three supplementary items per outcome',()=>{for(const outcome of getLesson(id)!.officialLearningOutcomes!){expect(markdown).toContain(outcome);expect(bank.filter(q=>q.officialLearningOutcome===outcome&&!q.supplementary)).toHaveLength(12);expect(cards.filter(c=>c.officialLearningOutcome===outcome&&c.supplementary)).toHaveLength(3)}expect(getLesson(id)?.formulaIds).toEqual([]);expect(markdown.match(/^### Worked example /gm)).toHaveLength(6);expect(markdown.match(/^### Exhibit /gm)).toHaveLength(3)});
 it('finds lesson, banks and navigator through issuance search',()=>{const index=buildSearchIndex(topics,lessons.filter(l=>l.id===id),[],cards as Flashcard[],{[id]:markdown},bank as unknown as Question[]);const found=matchSearch(index,'primary');for(const category of ['Lessons','Questions','Flashcards','Tools'])expect(found.some(x=>x.category===category)).toBe(true)});
 it('preserves previous notes and completion without auto-completing LM3',()=>{const old='fixed-income-02-fixed-income-cash-flows-and-types',state={...defaultProgress(),completedLessons:[old,'quant-returns-01'],bookmarkedLessons:[old,id],notes:{[old]:'Retained',[id]:'Read index rules'}};const restored=parseProgress(JSON.stringify(state));expect(restored).toMatchObject(state);expect(restored.completedLessons).not.toContain(id)});
});
