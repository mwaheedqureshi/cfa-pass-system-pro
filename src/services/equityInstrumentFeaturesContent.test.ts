import {describe,expect,it} from 'vitest';
import questions from '../data/questions/equity-01-equity-instrument-features.json';
import cards from '../data/flashcards/equity-01-equity-instrument-features.json';
import {lessons} from '../content/lessonManifest';
import {officialEquityModules,verifiedOfficialEquityModules,equityProgress} from '../content/equityCurriculum';

const lessonId='equity-01-equity-instrument-features';
describe('Equity LM1 instrument features',()=>{
 it('publishes 32 official and 8 supplementary questions and cards',()=>{expect(questions).toHaveLength(40);expect(cards).toHaveLength(40);expect(questions.filter(x=>!x.supplementary)).toHaveLength(32);expect(cards.filter(x=>!x.supplementary)).toHaveLength(32)});
 it('covers both official LOS exactly 20/20',()=>{const los=lessons.find(x=>x.id===lessonId)?.officialLearningOutcomes??[];expect(los).toHaveLength(2);expect(los.map(o=>questions.filter(q=>q.officialLearningOutcome===o).length)).toEqual([20,20]);expect(los.map(o=>cards.filter(q=>q.officialLearningOutcome===o).length)).toEqual([20,20])});
 it('has exactly three choices, substantive explanations, unique IDs, and 14/13/13 answers',()=>{expect(new Set(questions.map(x=>x.id)).size).toBe(40);expect(questions.every(x=>x.choices.length===3&&x.explanation.length>35&&x.incorrectChoiceExplanations.length===3)).toBe(true);expect([0,1,2].map(i=>questions.filter(x=>x.correctChoiceIndex===i).length)).toEqual([14,13,13])});
 it('owns zero formulas',()=>expect(lessons.find(x=>x.id===lessonId)?.formulaIds).toEqual([]));
 it('keeps LM1 verified as LM12 is published',()=>{expect(officialEquityModules).toHaveLength(12);expect(verifiedOfficialEquityModules.map(x=>x.id)).toEqual(['EQ-LM1','EQ-LM2','EQ-LM3','EQ-LM4','EQ-LM5','EQ-LM6','EQ-LM7','EQ-LM8','EQ-LM9','EQ-LM10','EQ-LM11','EQ-LM12']);expect(officialEquityModules.filter(x=>x.status==='pending')).toHaveLength(0);expect(equityProgress.completionPercent).toBe(100.0)});
});
