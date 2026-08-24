import {describe,expect,it} from 'vitest';
import {hhi,hhiConcentration,roic} from './IndustryAnalysisLab';

describe('Industry analysis calculations',()=>{
 it('calculates ROIC',()=>expect(roic(45,300,340)).toHaveProperty('value',expect.closeTo(0.1406,3)));
 it('rejects non-positive average invested capital',()=>{
  expect(roic(45,-300,300)).toHaveProperty('error');
  expect(roic(45,0,0)).toHaveProperty('error');
 });
 it('calculates HHI before a merger',()=>expect(hhi([30,25,20,15,10])).toHaveProperty('value',expect.closeTo(2250,0)));
 it('calculates HHI after a merger of the two largest firms',()=>expect(hhi([55,20,15,10])).toHaveProperty('value',expect.closeTo(3750,0)));
 it('calculates HHI using a top-down denominator with many small firms',()=>{
  const shares=[16,12,10,8,6,...Array(96).fill(0.5)];
  expect(hhi(shares)).toHaveProperty('value',expect.closeTo(624.0,1));
 });
 it('ignores zero shares and rejects negative shares',()=>{
  expect(hhi([30,0,0])).toHaveProperty('value',expect.closeTo(900,0));
  expect(hhi([30,-5])).toHaveProperty('error');
  expect(hhi([0,0])).toHaveProperty('error');
 });
 it('classifies concentration levels',()=>{
  expect(hhiConcentration(900)).toBe('Unconcentrated');
  expect(hhiConcentration(1500)).toBe('Moderately concentrated');
  expect(hhiConcentration(2250)).toBe('Highly concentrated');
 });
});
