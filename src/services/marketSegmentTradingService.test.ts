import {describe,it,expect} from 'vitest';
import {navigateMarket,initialMarketScenario as base,type MarketScenario} from './marketSegmentTradingService';
describe('LM3 market classification and hypothetical index rules',()=>{
 it.each([['BBB-', 'investment grade'],['BB+','high yield'],['D','default'],['unrated','unrated']] as const)('classifies %s at the proper boundary',(rating,expected)=>expect(navigateMarket({...base,rating}).credit).toBe(expected));
 it.each([[0,'matured'],[1,'short'],[1.01,'intermediate'],[10,'intermediate'],[10.01,'long']] as const)('classifies remaining years %s',(remainingYears,expected)=>expect(navigateMarket({...base,remainingYears}).maturity).toBe(expected));
 it('includes both inclusive aggregate minimums',()=>expect(navigateMarket({...base,remainingYears:1,sizeMillions:300}).eligible).toBe(true));
 it.each([{remainingYears:.99},{sizeMillions:299.99},{rating:'BB+'},{currency:'other'},{coupon:'floating'}] as const)('fails a mandatory aggregate criterion %j',change=>expect(navigateMarket({...base,...change}).eligible).toBe(false));
 it('admits some investment-grade emerging-market sovereign debt',()=>expect(navigateMarket({...base,profile:'em-sovereign',issuer:'sovereign',emerging:true,rating:'BBB+',sizeMillions:500,remainingYears:2.5}).eligible).toBe(true));
 it('distinguishes entry from retention',()=>{const input:MarketScenario={...base,profile:'em-sovereign',issuer:'sovereign',emerging:true,sizeMillions:500,remainingYears:2};expect(navigateMarket(input).eligible).toBe(false);expect(navigateMarket({...input,membership:'retention'}).eligible).toBe(true)});
 it('keeps the retention boundary inclusive and removes matured debt',()=>{const input:MarketScenario={...base,profile:'em-sovereign',issuer:'sovereign',emerging:true,sizeMillions:500,membership:'retention'};expect(navigateMarket({...input,remainingYears:1}).eligible).toBe(true);expect(navigateMarket({...input,remainingYears:.999}).eligible).toBe(false);expect(navigateMarket({...base,remainingYears:0}).eligible).toBe(false)});
 it('does not confuse credit and ESG, or currency and domicile',()=>{const input:MarketScenario={...base,profile:'sri-corporate',currency:'EUR',emerging:true};expect(navigateMarket(input).eligible).toBe(true);expect(navigateMarket({...input,esgPassed:false}).eligible).toBe(false);expect(navigateMarket({...input,rating:'BB+'}).eligible).toBe(false)});
 it('uses secondary seller proceeds independently of the stored primary scenario',()=>expect(navigateMarket({...base,stage:'secondary',placement:'shelf'}).process).toContain('proceeds normally go to the seller'));
 it.each(['underwritten','best-efforts','private','shelf','reopening'] as const)('explains primary %s',placement=>expect(navigateMarket({...base,placement}).process.length).toBeGreaterThan(70));
 it.each([-1,NaN,Infinity])('rejects invalid numeric inputs %s',value=>{expect(()=>navigateMarket({...base,remainingYears:value})).toThrow();expect(()=>navigateMarket({...base,sizeMillions:value})).toThrow()});
 it('rejects unknown categories rather than assigning a default',()=>expect(()=>navigateMarket({...base,rating:'BBB-minus'} as unknown as MarketScenario)).toThrow());
});
