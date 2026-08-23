import {describe,expect,it} from 'vitest';
import {constantGrowthValue,impliedGrowthRate,preferredValueFiniteMaturity,preferredValuePerpetual,twoStageGrowthValue,wacc} from './DcfGrowthPreferredValuationLab';

describe('DCF growth and preferred valuation calculations',()=>{
 it('calculates constant growth value',()=>expect(constantGrowthValue(4.2,.085,.043)).toHaveProperty('value',expect.closeTo(100,1)));
 it('calculates implied growth rate',()=>expect(impliedGrowthRate(8.4,200,.085)).toHaveProperty('value',expect.closeTo(.043,3)));
 it('calculates two-stage growth value',()=>{
  const perShareCf0=3500000/1500000;
  const result=twoStageGrowthValue(perShareCf0,.12,3,.04,.085);
  expect(result).toHaveProperty('value',expect.closeTo(66.78,1));
 });
 it('calculates WACC',()=>expect(wacc(.2,.06,.2,.8,.12)).toHaveProperty('value',expect.closeTo(.1056,4)));
 it('values finite-maturity and perpetual preferred stock',()=>{
  expect(preferredValueFiniteMaturity(77.5,1000,.08,3)).toHaveProperty('value',expect.closeTo(993.56,1));
  expect(preferredValuePerpetual(77.5,.08)).toHaveProperty('value',expect.closeTo(968.75,2));
 });
 it('rejects invalid inputs',()=>{
  expect(constantGrowthValue(4.2,.04,.05)).toHaveProperty('error');
  expect(impliedGrowthRate(8.4,0,.085)).toHaveProperty('error');
  expect(twoStageGrowthValue(3.5,.12,0,.04,.085)).toHaveProperty('error');
  expect(wacc(.3,.06,.2,.8,.12)).toHaveProperty('error');
  expect(preferredValueFiniteMaturity(77.5,1000,0,3)).toHaveProperty('error');
  expect(preferredValuePerpetual(77.5,0)).toHaveProperty('error');
 });
});
