import lm4Questions from '../data/questions/fixed-income-04-fixed-income-markets-for-corporate-issuers.json';
import lm4Cards from '../data/flashcards/fixed-income-04-fixed-income-markets-for-corporate-issuers.json';
import lm3Questions from '../data/questions/fixed-income-03-fixed-income-issuance-and-trading.json';
import lm3Cards from '../data/flashcards/fixed-income-03-fixed-income-issuance-and-trading.json';
import {describe,it,expect} from 'vitest';
import {loadFixedIncomeQuestions,loadFixedIncomeCards,loadFixedIncomeFormulas} from './fixedIncomeContentService';
import oldQuestions from '../data/questions/fixed-income-01-fixed-income-instrument-features.json';
import lm2Questions from '../data/questions/fixed-income-02-fixed-income-cash-flows-and-types.json';
import oldCards from '../data/flashcards/fixed-income-01-fixed-income-instrument-features.json';
import lm2Cards from '../data/flashcards/fixed-income-02-fixed-income-cash-flows-and-types.json';
describe('Fixed Income dynamic content regression',()=>{
 it('retains every LM1–LM4 questions and adds exactly 38 LM5 items',async()=>{const items=await loadFixedIncomeQuestions();expect(items).toHaveLength(223);expect(items.filter(q=>q.officialModuleId==='FI-LM1')).toEqual(oldQuestions);expect(items.filter(q=>q.officialModuleId==='FI-LM2')).toEqual(lm2Questions);expect(items.filter(q=>q.officialModuleId==='FI-LM3')).toEqual(lm3Questions);expect(items.filter(q=>q.officialModuleId==='FI-LM4')).toEqual(lm4Questions);expect(items.filter(q=>q.officialModuleId==='FI-LM5')).toHaveLength(38);expect(new Set(items.map(q=>q.id)).size).toBe(223)});
 it('retains LM1–LM4 recall decks and stable review IDs',async()=>{const items=await loadFixedIncomeCards();expect(items).toHaveLength(223);expect(items.filter(q=>q.officialModuleId==='FI-LM1')).toEqual(oldCards);expect(items.filter(q=>q.officialModuleId==='FI-LM2')).toEqual(lm2Cards);expect(items.filter(q=>q.officialModuleId==='FI-LM3')).toEqual(lm3Cards);expect(items.filter(q=>q.officialModuleId==='FI-LM4')).toEqual(lm4Cards);expect(items.filter(q=>q.officialModuleId==='FI-LM5')).toHaveLength(38)});
 it('retains three LM2 formulas and adds four LM4 records without duplicating shared formulas',async()=>{const items=await loadFixedIncomeFormulas();expect(items).toHaveLength(7);expect(items.filter(f=>f.officialModuleId==='FI-LM4')).toHaveLength(4);expect(items.filter(f=>f.officialModuleId==='FI-LM2').map(f=>f.id)).toEqual(['floating-coupon-fi-02','conversion-ratio-fi-02','conversion-value-fi-02'])});
});
