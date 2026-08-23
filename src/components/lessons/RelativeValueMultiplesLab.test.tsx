import {describe,expect,it} from 'vitest';
import {justifiedDividendYield,justifiedEvEbitda,justifiedPB,justifiedPE,justifiedPS,pvgoRatio} from './RelativeValueMultiplesLab';

describe('Relative value multiples calculations',()=>{
 it('calculates justified P/B',()=>expect(justifiedPB(.20,.05,.10)).toHaveProperty('value',expect.closeTo(3.0,2)));
 it('calculates justified P/E and its sensitivity',()=>{
  expect(justifiedPE(.80,.03,.08)).toHaveProperty('value',expect.closeTo(16.48,1));
  expect(justifiedPE(.80,.03,.12)).toHaveProperty('value',expect.closeTo(9.16,1));
  expect(justifiedPE(.80,.05,.08)).toHaveProperty('value',expect.closeTo(28.00,1));
 });
 it('calculates justified P/S consistent with justified P/E',()=>{
  const ps=justifiedPS(.15,.80,.03,.08);
  expect(ps).toHaveProperty('value',expect.closeTo(2.47,1));
  if('value'in ps)expect(ps.value/.15).toBeCloseTo(16.48,1);
 });
 it('calculates the PVGO ratio',()=>expect(pvgoRatio(3.00,50.00,.10)).toHaveProperty('value',expect.closeTo(.40,2)));
 it('calculates the justified dividend yield',()=>expect(justifiedDividendYield(.08,.03)).toHaveProperty('value',expect.closeTo(.0485,3)));
 it('calculates justified EV/EBITDA',()=>expect(justifiedEvEbitda(.30,.071,.02,150,300,190)).toHaveProperty('value',expect.closeTo(4.25,1)));
 it('rejects invalid inputs',()=>{
  expect(justifiedPB(.20,.10,.05)).toHaveProperty('error');
  expect(justifiedPE(.80,.08,.03)).toHaveProperty('error');
  expect(pvgoRatio(3.00,0,.10)).toHaveProperty('error');
  expect(justifiedDividendYield(.03,.08)).toHaveProperty('error');
  expect(justifiedEvEbitda(.30,.02,.071,150,300,190)).toHaveProperty('error');
  expect(justifiedEvEbitda(.30,.071,.02,150,0,190)).toHaveProperty('error');
 });
});
