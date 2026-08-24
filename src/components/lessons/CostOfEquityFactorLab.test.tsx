import {describe,expect,it} from 'vitest';
import {adjustedBeta,betaFromCorrelation,capm,capmWithCRP,multiFactorRequiredReturn,releverBeta,unleverBeta} from './CostOfEquityFactorLab';

describe('Cost of equity and factor model calculations',()=>{
 it('calculates CAPM required return',()=>expect(capm(0.035,1.30,0.09)).toHaveProperty('value',expect.closeTo(0.1065,3)));
 it('calculates beta from correlation and standard deviations',()=>{
  const result=betaFromCorrelation(0.55,0.38,0.19);
  expect(result).toHaveProperty('value',expect.closeTo(1.10,2));
 });
 it('rejects an invalid correlation or zero market std dev',()=>{
  expect(betaFromCorrelation(1.5,0.38,0.19)).toHaveProperty('error');
  expect(betaFromCorrelation(0.5,0.38,0)).toHaveProperty('error');
 });
 it('calculates adjusted beta',()=>expect(adjustedBeta(1.35,0.67)).toHaveProperty('value',expect.closeTo(1.23,2)));
 it('calculates unlevered beta',()=>{
  const result=unleverBeta(1.40,0.25,0.50);
  expect(result).toHaveProperty('value',expect.closeTo(1.02,2));
 });
 it('calculates relevered beta from an unlevered beta',()=>{
  const result=releverBeta(1.0182,0.28,0.80);
  expect(result).toHaveProperty('value',expect.closeTo(1.61,1));
 });
 it('calculates CAPM with a country risk premium',()=>{
  const result=capmWithCRP(0.045,1.20,0.05,0.02,0.30,0.12);
  expect(result).toHaveProperty('value',expect.closeTo(0.165,3));
 });
 it('calculates a general multi-factor required return (four-factor example)',()=>{
  const result=multiFactorRequiredReturn(0.04,[1.15,-0.25,0.30,0.15],[0.06,0.02,0.035,0.05]);
  expect(result).toHaveProperty('value',expect.closeTo(0.122,3));
 });
 it('calculates a two-factor APT required return',()=>{
  const result=multiFactorRequiredReturn(0.03,[0.80,1.20],[0.04,0.025]);
  expect(result).toHaveProperty('value',expect.closeTo(0.092,3));
 });
 it('rejects mismatched factor/premium arrays',()=>expect(multiFactorRequiredReturn(0.04,[1,2],[0.05])).toHaveProperty('error'));
});
