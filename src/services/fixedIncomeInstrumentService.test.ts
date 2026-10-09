import {describe,it,expect} from 'vitest';
import {classifyInstrument,defaultInstrumentInput as base,instrumentChoices} from './fixedIncomeInstrumentService';
describe('instrument and covenant classifier',()=>{
 it('separates original money-market boundary and remaining tenor',()=>{
  expect(classifyInstrument({...base,originalYears:1,remainingYears:0.5}).market).toBe('Money market at issuance');
  expect(classifyInstrument({...base,originalYears:1.01,remainingYears:0.5}).market).toBe('Capital market at issuance');
  expect(classifyInstrument({...base,remainingYears:0}).maturity).toBe('At contractual maturity');
 });
 it('retains debt classification for perpetual claims',()=>expect(classifyInstrument({...base,originalYears:null,remainingYears:null}).market).toContain('Perpetual debt'));
 it.each(['reporting','use-of-proceeds','pari-passu','cross-default','acquisition-redemption'] as const)('classifies %s affirmative',covenant=>expect(classifyInstrument({...base,covenant}).covenant.classification).toBe('Affirmative'));
 it.each(['negative-pledge','additional-debt','dividends','asset-disposal','coverage-restriction'] as const)('classifies %s negative',covenant=>expect(classifyInstrument({...base,covenant}).covenant.classification).toBe('Negative'));
 it('distinguishes call from put',()=>{
  expect(classifyInstrument({...base,option:'call'}).option).toContain('Issuer');
  expect(classifyInstrument({...base,option:'put'}).option).toContain('Holder');
 });
 it('uses the corrected negative pledge definition',()=>expect(classifyInstrument({...base,covenant:'negative-pledge'}).covenant.reason).toContain('no new lien'));
 it('requests context for ambiguity and missing repayment',()=>{
  expect(classifyInstrument({...base,covenant:'ambiguous'}).covenant.classification).toBe('Needs context');
  expect(classifyInstrument({...base,repayment:'unknown'}).warnings).toHaveLength(1);
 });
 it('does not force inconsistent issuer/source combinations',()=>{
  expect(classifyInstrument({...base,issuer:'special-purpose',repayment:'operations'}).warnings).toHaveLength(1);
  expect(classifyInstrument({...base,issuer:'special-purpose',repayment:'pool'}).warnings).toHaveLength(0);
 });
 it.each([-1,0,NaN,Infinity])('rejects invalid original tenor %s',originalYears=>expect(()=>classifyInstrument({...base,originalYears})).toThrow());
 it.each([-1,4,NaN,Infinity])('rejects invalid remaining tenor %s',remainingYears=>expect(()=>classifyInstrument({...base,remainingYears})).toThrow());
 it('rejects partially missing maturity',()=>expect(()=>classifyInstrument({...base,originalYears:null})).toThrow());
 it.each(Object.keys(instrumentChoices))('rejects unknown %s',key=>expect(()=>classifyInstrument({...base,[key]:'unrecognized'})).toThrow());
 it('does not mutate inputs and keeps covenant independent of coupon',()=>{
  const frozen=Object.freeze({...base,covenant:'negative-pledge' as const});
  const initial=classifyInstrument(frozen);
  for(const coupon of instrumentChoices.coupon)expect(classifyInstrument({...frozen,coupon}).covenant).toEqual(initial.covenant);
  expect(frozen).toEqual({...base,covenant:'negative-pledge'});
 });
});
