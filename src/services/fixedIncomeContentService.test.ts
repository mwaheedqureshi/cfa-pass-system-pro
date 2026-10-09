import {describe,it,expect} from 'vitest';
import {loadFixedIncomeQuestions,loadFixedIncomeCards,loadFixedIncomeFormulas} from './fixedIncomeContentService';
import oldQuestions from '../data/questions/fixed-income-01-fixed-income-instrument-features.json';
import lm2Questions from '../data/questions/fixed-income-02-fixed-income-cash-flows-and-types.json';
import oldCards from '../data/flashcards/fixed-income-01-fixed-income-instrument-features.json';
import lm2Cards from '../data/flashcards/fixed-income-02-fixed-income-cash-flows-and-types.json';
describe('Fixed Income dynamic content regression',()=>{
 it('retains every LM1/LM2 question and adds exactly 45 LM3 items',async()=>{const items=await loadFixedIncomeQuestions();expect(items).toHaveLength(135);expect(items.filter(q=>q.officialModuleId==='FI-LM1')).toEqual(oldQuestions);expect(items.filter(q=>q.officialModuleId==='FI-LM2')).toEqual(lm2Questions);expect(new Set(items.map(q=>q.id)).size).toBe(135)});
 it('retains LM1/LM2 recall decks and stable review IDs',async()=>{const items=await loadFixedIncomeCards();expect(items).toHaveLength(135);expect(items.filter(q=>q.officialModuleId==='FI-LM1')).toEqual(oldCards);expect(items.filter(q=>q.officialModuleId==='FI-LM2')).toEqual(lm2Cards)});
 it('loads three LM2 formulas without duplicating the shared loan formula',async()=>{const items=await loadFixedIncomeFormulas();expect(items).toHaveLength(3);expect(items.map(f=>f.id)).toEqual(['floating-coupon-fi-02','conversion-ratio-fi-02','conversion-value-fi-02'])});
});
