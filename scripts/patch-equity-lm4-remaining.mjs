import {readFile,writeFile} from 'node:fs/promises';
const edits={
 'src/content/lessonManifest.test.ts':[['forty-two','forty-three'],['toHaveLength(42)','toHaveLength(43)']],
 'src/pages/TopicPage.tsx':[
  ['official modules published · 25%','official modules published · 33.33%'],
  ['LM4 through LM12 remain pending.','LM5 through LM12 remain pending.'],
  ['equity-03-equity-issuance-and-trading&mode=chapter-exam">EQ-LM3 chapter exam','equity-04-sources-of-equity-returns&mode=chapter-exam">EQ-LM4 chapter exam'],
  ['equity-03-equity-issuance-and-trading">EQ-LM3 flashcards','equity-04-sources-of-equity-returns">EQ-LM4 flashcards'],
  ['equity-03-equity-issuance-and-trading">Open EQ-LM3 lesson','equity-04-sources-of-equity-returns">Open EQ-LM4 lesson']
 ],
 'scripts/validate-quant-mapping.mjs':[
  ["'EquityIssuanceVenueLiquidityLab'","'EquityIssuanceVenueLiquidityLab','EquityReturnSourceLab'"]
 ]
};
for(const[p,reps]of Object.entries(edits)){let s=await readFile(p,'utf8');for(const[from,to]of reps){if(!s.includes(from))throw new Error(`${p}: missing ${from}`);s=s.replace(from,to)}await writeFile(p,s)}
console.log('Remaining LM4 replacements applied.');
