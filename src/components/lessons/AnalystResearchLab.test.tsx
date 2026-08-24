import {describe,expect,it} from 'vitest';
import {expectedAppreciation,impliedLongRunGrowthRate} from './AnalystResearchLab';

describe('Analyst research calculations',()=>{
 it('calculates the market-implied long-run growth rate (Analyst A)',()=>{
  const result=impliedLongRunGrowthRate(20000,[400,600,900],0.10,950);
  expect(result).toHaveProperty('value',expect.closeTo(0.0613,3));
 });
 it('calculates a lower implied growth rate for a longer, stronger explicit forecast (Analyst B)',()=>{
  const result=impliedLongRunGrowthRate(20000,[400,600,900,1300],0.10,1400);
  expect(result).toHaveProperty('value',expect.closeTo(0.0456,3));
 });
 it('rejects invalid implied-growth-rate inputs',()=>{
  expect(impliedLongRunGrowthRate(0,[400],0.10,500)).toHaveProperty('error');
  expect(impliedLongRunGrowthRate(20000,[],0.10,500)).toHaveProperty('error');
  expect(impliedLongRunGrowthRate(20000,[400],0.10,0)).toHaveProperty('error');
  expect(impliedLongRunGrowthRate(100,[400],0.10,500)).toHaveProperty('error');
 });
 it('calculates expected one-year appreciation',()=>{
  expect(expectedAppreciation(50,55)).toHaveProperty('value',expect.closeTo(0.10,2));
  expect(expectedAppreciation(80,76)).toHaveProperty('value',expect.closeTo(-0.05,2));
 });
 it('rejects a non-positive current price',()=>expect(expectedAppreciation(0,55)).toHaveProperty('error'));
});
