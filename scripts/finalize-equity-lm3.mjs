import {readFile,writeFile} from 'node:fs/promises';
const edits={
 'scripts/validate-equity-content.mjs':[['files.length===10','files.length===7']],
 'src/pages/TopicPage.tsx':[['16.67%','25%'],['LM3 through LM12 remain pending.','LM4 through LM12 remain pending.'],['equity-02-equity-jurisdictions-classes-and-the-voting-process&mode=chapter-exam">EQ-LM2 chapter exam','equity-03-equity-issuance-and-trading&mode=chapter-exam">EQ-LM3 chapter exam'],['equity-02-equity-jurisdictions-classes-and-the-voting-process">EQ-LM2 flashcards','equity-03-equity-issuance-and-trading">EQ-LM3 flashcards'],['equity-02-equity-jurisdictions-classes-and-the-voting-process">Open EQ-LM2 lesson','equity-03-equity-issuance-and-trading">Open EQ-LM3 lesson']],
 'scripts/validate-quant-mapping.mjs':[["'JurisdictionClassVotingExplorer'","'JurisdictionClassVotingExplorer','EquityIssuanceVenueLiquidityLab'"]]
};
for(const[p,replacements]of Object.entries(edits)){let text=await readFile(p,'utf8');for(const[from,to]of replacements){if(!text.includes(from))throw new Error(`${p}: missing ${from}`);text=text.replace(from,to)}await writeFile(p,text)}
console.log('Equity LM3 mechanical integration updates complete.');
