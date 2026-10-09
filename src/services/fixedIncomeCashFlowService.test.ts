import {describe,it,expect} from 'vitest';
import {amortizingSchedule,floatingCoupon,indexedCoupon,conversionTerms,deferredSchedule,contingencyMeaning} from './fixedIncomeCashFlowService';
describe('LM2 cash flow calculations',()=>{
 it('matches an independently computed three-period loan',()=>{
  const rows=amortizingSchedule(1200,0.02,3);
  expect(rows[0].payment).toBeCloseTo(416.105607110182,9);expect(rows[0].interest).toBe(24);
  expect(rows[0].principal).toBeCloseTo(392.105607110182,9);expect(rows[2].closing).toBe(0);
 });
 it('separates final regular payment and balloon',()=>{
  const rows=amortizingSchedule(1200,0.02,3,600);
  expect(rows[0].payment).toBeCloseTo(220.052803555091,9);expect(rows[2].balloon).toBe(600);
  expect(rows[2].payment).toBeCloseTo(rows[0].payment+600,8);
 });
 it.each([0,0.000000000001,0.02,-0.01])('conserves principal and present value at rate %s',rate=>{
  const rows=amortizingSchedule(10000,rate,12,2000);
  expect(rows.reduce((sum,row)=>sum+row.principal+row.balloon,0)).toBeCloseTo(10000,7);
  expect(rows.reduce((sum,row)=>sum+row.payment/(1+rate)**row.period,0)).toBeCloseTo(10000,6);
  for(const row of rows)expect(row.payment).toBeCloseTo(row.interest+row.principal+row.balloon,8);
 });
 it('handles the zero-rate analytic limit',()=>{
  expect(amortizingSchedule(1200,0,3)[0].payment).toBe(400);
  expect(amortizingSchedule(1200,0,3,600)[2].payment).toBe(800);
 });
 it('reduces to a bullet when balloon equals par',()=>{
  const rows=amortizingSchedule(1200,0.02,3,1200);
  expect(rows[0].payment).toBeCloseTo(24,10);expect(rows[2].payment).toBeCloseTo(1224,10);
 });
 it('supports a single period and long bounded schedules',()=>{
  expect(amortizingSchedule(100,0.01,1)[0].payment).toBeCloseTo(101,10);
  expect(amortizingSchedule(100000,0.005,600)).toHaveLength(600);
 });
 it.each([[0,0.02,3,0],[-1,0.02,3,0],[NaN,0.02,3,0],[100,-1,3,0],[100,Infinity,3,0],[100,0.02,0,0],[100,0.02,2.5,0],[100,0.02,601,0],[100,0.02,3,-1],[100,0.02,3,101]])('rejects invalid schedule %s/%s/%s/%s',(p,r,n,b)=>expect(()=>amortizingSchedule(p,r,n,b)).toThrow());
 it('converts negative reference percent and spread bps correctly',()=>{
  expect(floatingCoupon(80000,-0.005,150,4)).toEqual({annualRate:0.009999999999999998,coupon:199.99999999999997});
  expect(floatingCoupon(80000,0.01,150,4).coupon).toBeCloseTo(500,10);
 });
 it('allows a signed unfloored reset, and zero total coupon',()=>{
  expect(floatingCoupon(1000,-0.01,50,2).coupon).toBe(-2.5);
  expect(floatingCoupon(1000,-0.01,100,2).coupon).toBe(0);
 });
 it('rejects invalid coupon frequency and nonfinite inputs',()=>{
  expect(()=>floatingCoupon(100,0.02,100,3)).toThrow();expect(()=>floatingCoupon(100,NaN,100,2)).toThrow();
  expect(()=>floatingCoupon(100,2,0,2)).toThrow();
 });
 it('indexes principal before computing coupons, with separate assumed maturity floor',()=>{
  const indexed=indexedCoupon(1000,200,204,0.02,2);
  expect(indexed.adjustedPrincipal).toBe(1020);expect(indexed.coupon).toBeCloseTo(10.2,12);expect(indexed.maturityPrincipalWithFloor).toBe(1020);
  expect(indexedCoupon(1000,200,190,0.02,2)).toEqual({adjustedPrincipal:950,coupon:9.5,maturityPrincipalWithFloor:1000});
 });
 it('rejects invalid price indices and coupons',()=>{
  expect(()=>indexedCoupon(1000,0,200,0.02,2)).toThrow();expect(()=>indexedCoupon(1000,200,-1,0.02,2)).toThrow();expect(()=>indexedCoupon(1000,200,204,-0.02,2)).toThrow();
 });
 it('calculates conversion without prematurely rounding shares',()=>{
  const terms=conversionTerms(1000,42,35);expect(terms.ratio).toBeCloseTo(23.8095238095,9);expect(terms.value).toBeCloseTo(833.3333333333,8);
  expect(conversionTerms(1000,40,40).value).toBe(1000);expect(conversionTerms(1000,40,0).value).toBe(0);
 });
 it('rejects zero conversion price, negative stock price and nonfinite values',()=>{
  expect(()=>conversionTerms(1000,0,50)).toThrow();expect(()=>conversionTerms(1000,40,-1)).toThrow();expect(()=>conversionTerms(1000,40,Infinity)).toThrow();
 });
 it('rejects finite inputs whose indexed or conversion results overflow',()=>{
  expect(()=>indexedCoupon(1000,Number.MIN_VALUE,200,0.02,2)).toThrow();
  expect(()=>conversionTerms(1000,Number.MIN_VALUE,50)).toThrow();
 });
 it('rejects overflowing maturity receipts rather than displaying Infinity',()=>{
  expect(()=>amortizingSchedule(Number.MAX_VALUE,1,1,Number.MAX_VALUE)).toThrow();
  expect(()=>deferredSchedule(Number.MAX_VALUE,1,1,1,0)).toThrow();
 });
 it('models specified deferred coupons without inventing capitalization',()=>{
  const rows=deferredSchedule(1000,0.06,2,4,2);
  expect(rows.map(r=>r.payment)).toEqual([0,0,30,1030]);expect(rows.map(r=>r.opening)).toEqual([1000,1000,1000,1000]);
 });
 it('rejects impossible deferral boundaries and permits zero delay',()=>{
  expect(()=>deferredSchedule(1000,0.06,2,4,4)).toThrow();expect(()=>deferredSchedule(1000,0.06,2,4,-1)).toThrow();expect(deferredSchedule(1000,0.06,2,4,0)[0].payment).toBe(30);
 });
 it('classifies the decision holder and avoids stock-price-triggered CoCo claims',()=>{
  expect(contingencyMeaning('call')).toContain('Issuer');expect(contingencyMeaning('put')).toContain('Holder');
  expect(contingencyMeaning('conversion')).toContain('not a complete bond price');expect(contingencyMeaning('coco')).toContain('stock-price decline alone is not the trigger');
  expect(()=>contingencyMeaning('bad' as 'call')).toThrow();
 });
});
