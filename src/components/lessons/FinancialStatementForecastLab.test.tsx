import {describe,expect,it} from 'vitest';
import {disaggregatedFCFF,financingNeeds,fractionalOwnership,irrFromROI,preMoneyValuation,probabilityWeightedValue,startUpValuation} from './FinancialStatementForecastLab';

describe('Financial statement forecast calculations',()=>{
 it('calculates disaggregated FCFF from NOPAT and net investment',()=>expect(disaggregatedFCFF(200,90,50,20,.25,4,6)).toHaveProperty('value',20));
 it('calculates financing needs',()=>expect(financingNeeds(12,5,8,0)).toBe(-1));
 it('calculates start-up valuation from a target ROI',()=>expect(startUpValuation(500,4,12)).toHaveProperty('value',expect.closeTo(166.7,1)));
 it('derives IRR from a target ROI',()=>expect(irrFromROI(12,6)).toHaveProperty('value',expect.closeTo(.513,2)));
 it('calculates pre-money valuation and fractional ownership',()=>{
  expect(preMoneyValuation(166.7,40)).toHaveProperty('value',expect.closeTo(126.7,1));
  expect(fractionalOwnership(40,166.7)).toHaveProperty('value',expect.closeTo(.24,2));
 });
 it('calculates probability-weighted scenario value',()=>{
  const result=probabilityWeightedValue([{probability:.75,value:80},{probability:.25,value:8}]);
  expect(result).toHaveProperty('value',expect.closeTo(62.0,1));
 });
 it('rejects invalid inputs',()=>{
  expect(disaggregatedFCFF(200,90,50,20,1.5,4,6)).toHaveProperty('error');
  expect(startUpValuation(500,4,0)).toHaveProperty('error');
  expect(irrFromROI(0,6)).toHaveProperty('error');
  expect(preMoneyValuation(0,40)).toHaveProperty('error');
  expect(fractionalOwnership(40,0)).toHaveProperty('error');
  expect(probabilityWeightedValue([{probability:.5,value:10},{probability:.2,value:20}])).toHaveProperty('error');
 });
});
