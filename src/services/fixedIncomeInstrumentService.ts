export const instrumentChoices = {
 issuer: ['sovereign', 'local-government', 'corporate', 'special-purpose'] as const,
 coupon: ['fixed', 'floating', 'zero'] as const,
 seniority: ['senior-secured', 'senior-unsecured', 'subordinated'] as const,
 repayment: ['taxes', 'project-fees', 'operations', 'pool', 'unknown'] as const,
 option: ['none', 'call', 'put', 'conversion'] as const,
 covenant: ['reporting', 'use-of-proceeds', 'pari-passu', 'cross-default', 'acquisition-redemption', 'negative-pledge', 'additional-debt', 'dividends', 'asset-disposal', 'coverage-restriction', 'ambiguous'] as const,
};
type Choice<K extends keyof typeof instrumentChoices> = typeof instrumentChoices[K][number];
export type InstrumentInput = {
 issuer: Choice<'issuer'>; originalYears: number | null; remainingYears: number | null;
 coupon: Choice<'coupon'>; seniority: Choice<'seniority'>; repayment: Choice<'repayment'>;
 option: Choice<'option'>; covenant: Choice<'covenant'>;
};
export const defaultInstrumentInput: InstrumentInput = {issuer:'corporate',originalYears:3,remainingYears:2,coupon:'fixed',seniority:'senior-unsecured',repayment:'operations',option:'none',covenant:'reporting'};
const covenants: Record<Choice<'covenant'>, {classification:'Affirmative'|'Negative'|'Needs context'; reason:string}> = {
 reporting:{classification:'Affirmative',reason:'Provide timely financial reports.'},
 'use-of-proceeds':{classification:'Affirmative',reason:'Use funds for the agreed purpose.'},
 'pari-passu':{classification:'Affirmative',reason:'Honor equal footing with debt of similar seniority; not with all claims.'},
 'cross-default':{classification:'Affirmative',reason:'Recognize default on another covered debt as default here, following LM1 taxonomy.'},
 'acquisition-redemption':{classification:'Affirmative',reason:'Honor a holder redemption commitment after acquisition, following LM1 taxonomy.'},
 'negative-pledge':{classification:'Negative',reason:'Restrict pledging assets for new debt that subordinates existing creditors; no new lien is granted.'},
 'additional-debt':{classification:'Negative',reason:'Restrict additional borrowing under the contract.'},
 dividends:{classification:'Negative',reason:'Limit distributions that remove repayment resources.'},
 'asset-disposal':{classification:'Negative',reason:'Restrict specified asset sales.'},
 'coverage-restriction':{classification:'Negative',reason:'A coverage minimum limiting leverage or borrowing is a negative restriction.'},
 ambiguous:{classification:'Needs context',reason:'Specify the action required or restricted. A label alone cannot establish covenant substance.'},
};
export function classifyInstrument(input: InstrumentInput) {
 for (const key of Object.keys(instrumentChoices) as (keyof typeof instrumentChoices)[]) {
  if (!(instrumentChoices[key] as readonly unknown[]).includes(input[key])) throw new Error(`Unknown ${key}.`);
 }
 const perpetual = input.originalYears === null && input.remainingYears === null;
 if (!perpetual && (input.originalYears === null || input.remainingYears === null)) throw new Error('Provide both tenors, or select perpetual.');
 if (!perpetual && (!Number.isFinite(input.originalYears) || !Number.isFinite(input.remainingYears) || input.originalYears! <= 0 || input.remainingYears! < 0 || input.remainingYears! > input.originalYears!)) throw new Error('Tenors must be finite: original > 0 and remaining between zero and original.');
 const warnings: string[] = [];
 if (input.repayment === 'unknown') warnings.push('Repayment source is missing; inspect the indenture before assessing payment capacity.');
 const expected: Record<Choice<'issuer'>, readonly Choice<'repayment'>[]> = {sovereign:['taxes'], 'local-government':['taxes','project-fees'], corporate:['operations'], 'special-purpose':['pool']};
 if (input.repayment !== 'unknown' && !expected[input.issuer].includes(input.repayment)) warnings.push('The selected repayment source is atypical for this LM1 issuer category. Check the legal issuer and indenture; the label does not resolve the structure.');
 return {
  market: perpetual ? 'Perpetual debt: no stated maturity' : input.originalYears! <= 1 ? 'Money market at issuance' : 'Capital market at issuance',
  maturity: perpetual ? 'No stated final payment date' : input.remainingYears === 0 ? 'At contractual maturity' : `${input.remainingYears} years remaining`,
  coupon: {fixed:'Fixed rate applied to par; frequency sets regular payment amounts.',floating:'Reference rate resets plus a usually fixed contractual spread.',zero:'No periodic coupon; a conventional discount issue delivers interest through redemption.'}[input.coupon],
  priority: {'senior-secured':'Senior claim with designated collateral as secondary recovery; payment is not guaranteed.','senior-unsecured':'Senior creditor claim without designated collateral; ranks ahead of subordinated debt.',subordinated:'Junior debt: payment follows satisfaction of senior claims.'}[input.seniority],
  repayment: {taxes:'Tax and fiscal resources.', 'project-fees':'Identified project fees or revenues.',operations:'Operating cash flows are primary; collateral is secondary for secured corporate debt.',pool:'Owned loan or receivable pool cash flows of the special purpose issuer.',unknown:'Unknown: inspect repayment terms.'}[input.repayment],
  option: {none:'No embedded option selected.',call:'Issuer may redeem under the call terms.',put:'Holder may require redemption under the put terms.',conversion:'Conversion to equity under specified terms; no option valuation here.'}[input.option],
  covenant: covenants[input.covenant], warnings,
 };
}
