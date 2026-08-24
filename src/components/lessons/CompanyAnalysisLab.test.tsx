import {describe,expect,it} from 'vitest';
import {cashConversionCycle,degreeOfFinancialLeverage,operatingProfit} from './CompanyAnalysisLab';

describe('Company analysis calculations',()=>{
 it('calculates operating profit',()=>expect(operatingProfit(10000,50,30,120000)).toHaveProperty('value',expect.closeTo(80000,0)));
 it('shows a larger proportional profit change under operating leverage',()=>{
  const base=operatingProfit(10000,50,30,120000);
  const up=operatingProfit(11000,50,30,120000);
  if('value'in base&&'value'in up)expect((up.value-base.value)/base.value).toBeCloseTo(0.25,2);
 });
 it('rejects invalid operating profit inputs',()=>{
  expect(operatingProfit(-1,50,30,120000)).toHaveProperty('error');
  expect(operatingProfit(10000,20,30,120000)).toHaveProperty('error');
 });
 it('calculates the cash conversion cycle',()=>expect(cashConversionCycle(45,30,40)).toHaveProperty('value',expect.closeTo(35,0)));
 it('allows a negative cash conversion cycle',()=>expect(cashConversionCycle(30,20,55)).toHaveProperty('value',expect.closeTo(-5,0)));
 it('rejects negative days inputs',()=>expect(cashConversionCycle(-1,30,40)).toHaveProperty('error'));
 it('calculates the degree of financial leverage',()=>expect(degreeOfFinancialLeverage(25,10)).toHaveProperty('value',expect.closeTo(2.5,2)));
 it('rejects a zero percentage change in operating income',()=>expect(degreeOfFinancialLeverage(25,0)).toHaveProperty('error'));
});
