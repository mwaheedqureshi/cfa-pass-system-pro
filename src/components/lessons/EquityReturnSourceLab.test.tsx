import {describe,expect,it} from 'vitest';
import {dividendFutureValue,exDividendResidual,holdingReturn,multiPeriodPrice,onePeriodPrice} from './EquityReturnSourceLab';

describe('Equity return source calculations',()=>{
 it('calculates holding period returns with dividends',()=>expect(holdingReturn(20,22.5,1)).toHaveProperty('value',.175));
 it('decomposes ex-dividend residuals',()=>expect(exDividendResidual(-.0462,-.0255,-.0117)).toBeCloseTo(-.009,6));
 it('values reinvested dividend timing',()=>expect(dividendFutureValue(1,.01,.5)).toHaveProperty('value',expect.closeTo(1.004988,5)));
 it('prices one- and multi-period expected equity cash flows',()=>{expect(onePeriodPrice(55,2.5,.12)).toHaveProperty('value',expect.closeTo(51.3393,4));expect(multiPeriodPrice(65,2.5,.12,3)).toHaveProperty('value',expect.closeTo(52.27,2))});
 it('rejects invalid price and discount inputs',()=>{expect(holdingReturn(0,22,1)).toHaveProperty('error');expect(onePeriodPrice(50,1,-1)).toHaveProperty('error')});
});
