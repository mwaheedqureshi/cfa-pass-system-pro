export const governmentIssuers=['sovereign','local-go','local-revenue','agency','supranational','corporate'] as const;
export const governmentFundingNeeds=['cash-timing','long-investment','refinancing'] as const;
export const governmentAuctionStages=['announcement','bidding','allocation','settlement','secondary'] as const;
export const governmentIssueSeasoning=['latest','older'] as const;
export const governmentSupport=['none','implicit','explicit'] as const;
export const governmentAuctionPricing=['single','multiple'] as const;
export type GovernmentIssuanceInput={issuer:typeof governmentIssuers[number];fundingNeed:typeof governmentFundingNeeds[number];stage:typeof governmentAuctionStages[number];seasoning:typeof governmentIssueSeasoning[number];support:typeof governmentSupport[number];pricing:typeof governmentAuctionPricing[number]};
const repayment:Record<GovernmentIssuanceInput['issuer'],string>={
 sovereign:'National taxes, tariffs, fees and public-enterprise receipts.',
 'local-go':'General tax cash flows within the local or regional jurisdiction.',
 'local-revenue':'Specified project revenues such as tolls or user fees.',
 agency:'Activity cash flows are primary; documented government backing may be secondary.',
 supranational:'Institutional resources and sovereign member financial support.',
 corporate:'Operating cash flows and applicable contractual security or secondary sources.'
};
export function navigateGovernmentIssuance(input:GovernmentIssuanceInput){
 if(!input||typeof input!=='object')throw new Error('Choose a complete funding scenario.');
 const checks=[['issuer',governmentIssuers],['fundingNeed',governmentFundingNeeds],['stage',governmentAuctionStages],['seasoning',governmentIssueSeasoning],['support',governmentSupport],['pricing',governmentAuctionPricing]] as const;
 for(const [key,allowed] of checks)if(!(allowed as readonly string[]).includes(input[key]))throw new Error('Choose a valid '+key+'.');
 const sovereign=input.issuer==='sovereign';
 const financing=input.fundingNeed==='cash-timing'?'Short-term funding can bridge cash timing; sovereign bills typically mature in one to twelve months.':input.fundingNeed==='long-investment'?'Longer funding can align with investment cash flows and reduce refinancing concentration.':'Spread maturities to manage rollover exposure; maturity changes alone do not change the fiscal debt level.';
 const support=input.support==='explicit'?'An explicit guarantee applies only as established by the legal terms; it does not guarantee liquidity.':input.support==='implicit'?'Implicit support or public ownership is not an explicit debt guarantee.':'No secondary government guarantee is assumed; inspect the actual repayment terms.';
 const stages={announcement:'Debt office announces security type, size, auction and issue dates, maturity and bidding times.',bidding:'Competitive bids state acceptable price or yield and quantity; eligible non-competitive bids accept the auction price.',allocation:input.pricing==='single'?'Rank highest prices or lowest yields first. Winners pay the common clearing price; bids above the stop yield fail.':'Rank highest prices or lowest yields first. Winners pay their own accepted bid prices for the same contractual bond.',settlement:'Deliver allocated securities against payment to successful bidders.',secondary:'Usually OTC trading through brokers or dealers; some markets also use exchanges or electronic venues.'};
 const process=sovereign?stages[input.stage]:input.issuer==='corporate'?(input.stage==='secondary'?stages.secondary:'Typical corporate issuance uses investment-bank underwriting and bookbuilding rather than the standard sovereign auction sequence.'):'Agency, local and supranational funding methods depend on the issuer and offering terms; do not apply the sovereign auction sequence automatically.';
 const benchmark=sovereign?(input.seasoning==='latest'?'On-the-run: latest comparable sovereign issue; typically more liquid and used for benchmark analysis.':'Off-the-run: older comparable sovereign issue; typically less liquid than the latest benchmark.'):'On/off-the-run sovereign benchmark classification is not automatically applied to this issuer category.';
 return {repayment:repayment[input.issuer],financing,support,process,benchmark,qualification:'Classification uses stated categories, not a credit rating, bond valuation or investment recommendation. Liquidity advantages and auction cost benefits are tendencies, not guarantees.'};
}
