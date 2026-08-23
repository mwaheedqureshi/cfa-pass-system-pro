import {describe,expect,it} from 'vitest';
import {bookValuePerShare,enterpriseValue,evMultiple,priceToBook,scenarioWeightedValue} from './EquityValuationBuildingBlocksLab';

describe('Equity valuation building block calculations',()=>{
 it('calculates book value per share and price-to-book',()=>{expect(bookValuePerShare(200,10)).toHaveProperty('value',20);expect(priceToBook(95,20)).toHaveProperty('value',4.75)});
 it('builds enterprise value and EV multiple',()=>{expect(enterpriseValue(950,500,0,100)).toBe(1350);expect(evMultiple(1350,150)).toHaveProperty('value',9)});
 it('computes scenario-weighted intrinsic value',()=>{
  const equal=scenarioWeightedValue([{probability:1/3,price:18.25},{probability:1/3,price:26.59},{probability:1/3,price:34.93}]);
  expect(equal).toHaveProperty('value',expect.closeTo(26.59,2));
  const skewed=scenarioWeightedValue([{probability:.3,price:18.25},{probability:.5,price:26.59},{probability:.2,price:34.93}]);
  expect(skewed).toHaveProperty('value',expect.closeTo(25.76,2));
 });
 it('rejects invalid inputs',()=>{
  expect(bookValuePerShare(200,0)).toHaveProperty('error');
  expect(priceToBook(95,0)).toHaveProperty('error');
  expect(evMultiple(1350,0)).toHaveProperty('error');
  expect(scenarioWeightedValue([{probability:.5,price:10},{probability:.2,price:20}])).toHaveProperty('error');
 });
});
