import {describe,expect,it} from 'vitest';
import {moduleBreakdown,selectBalancedAssessment} from './assessmentService';
import {officialEquityModules} from '../content/equityCurriculum';
import equityQuestions01 from '../data/questions/equity-01-equity-instrument-features.json';
import equityQuestions02 from '../data/questions/equity-02-equity-jurisdictions-classes-and-the-voting-process.json';
import equityQuestions03 from '../data/questions/equity-03-equity-issuance-and-trading.json';
import equityQuestions04 from '../data/questions/equity-04-sources-of-equity-returns.json';
import equityQuestions05 from '../data/questions/equity-05-introduction-to-equity-valuation.json';
import equityQuestions06 from '../data/questions/equity-06-discounted-cash-flow-dcf-and-growth-models.json';
import equityQuestions07 from '../data/questions/equity-07-relative-value-equity-valuation-approaches.json';
import equityQuestions08 from '../data/questions/equity-08-financial-statement-forecasting-in-equity-valuation.json';
import equityQuestions09 from '../data/questions/equity-09-industry-and-competitive-analysis.json';
import equityQuestions10 from '../data/questions/equity-10-company-analysis-past-present-and-future.json';
import equityQuestions11 from '../data/questions/equity-11-equity-analyst-research-reports.json';
import equityQuestions12 from '../data/questions/equity-12-the-capital-asset-pricing-model-market-model-and-other-factor-based-equity-models.json';
import type {Question} from '../data/types';

const equity=[...equityQuestions01,...equityQuestions02,...equityQuestions03,...equityQuestions04,...equityQuestions05,...equityQuestions06,...equityQuestions07,...equityQuestions08,...equityQuestions09,...equityQuestions10,...equityQuestions11,...equityQuestions12] as unknown as Question[];

describe('Equity comprehensive assessment module lookup and routing',()=>{
 it('resolves every real Equity lessonId to its official EQ-LM module via officialEquityModuleForLesson',()=>{
  const selected=selectBalancedAssessment(equity,84,2708);
  expect(selected).toHaveLength(84);
  const answers=selected.map(q=>({questionId:q.id,lessonId:q.lessonId,correct:true,confidence:'confident' as const}));
  const breakdown=moduleBreakdown(answers);
  const ids=Object.keys(breakdown);
  expect(new Set(ids).size).toBe(12);
  for(const id of ids)expect(officialEquityModules.some(m=>m.id===id)).toBe(true);
 });
 it('balances the 84-question assessment 7 per module across all 12 Equity modules',()=>{
  const selected=selectBalancedAssessment(equity,84,2708);
  const counts=officialEquityModules.map(m=>selected.filter(q=>q.officialModuleId===m.id).length);
  expect(counts).toEqual(Array(12).fill(7));
 });
 it('excludes supplementary questions from the balanced selection by default',()=>{
  const selected=selectBalancedAssessment(equity,84,2708);
  expect(selected.every(q=>!q.supplementary)).toBe(true);
 });
 it('is deterministic across repeated calls with the same seed (resume support)',()=>{
  expect(selectBalancedAssessment(equity,84,2708).map(q=>q.id)).toEqual(selectBalancedAssessment(equity,84,2708).map(q=>q.id));
 });
});
