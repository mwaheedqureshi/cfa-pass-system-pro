import type {Question} from '../data/types';
export const fixedIncomeLm2LessonId='fixed-income-02-fixed-income-cash-flows-and-types';
export const fixedIncomeLm2Outcomes=['describe common cash flow structures of fixed-income instruments and contrast cash flow contingency provisions that benefit issuers and investors','describe how legal, regulatory, and tax considerations affect the issuance and trading of fixed-income securities'];
export function selectFixedIncomeLm2Chapter(questions:readonly Question[],random:()=>number=Math.random):Question[]{
 const official=questions.filter(q=>q.lessonId===fixedIncomeLm2LessonId&&q.officialModuleId==='FI-LM2'&&!q.supplementary);
 if(new Set(official.map(q=>q.id)).size!==official.length||official.some(q=>!fixedIncomeLm2Outcomes.includes(q.officialLearningOutcome??'')))throw new Error('LM2 requires unique official IDs and exact outcomes.');
 const shuffle=(items:Question[])=>{const out=[...items];for(let i=out.length-1;i>0;i--){const sample=random();if(!Number.isFinite(sample)||sample<0||sample>=1)throw new Error('Random sample must be in [0,1).');const j=Math.floor(sample*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
 return shuffle(fixedIncomeLm2Outcomes.flatMap((outcome,index)=>{const count=index===0?9:3,group=official.filter(q=>q.officialLearningOutcome===outcome);if(group.length<count)throw new Error('Insufficient official-target questions for an LM2 outcome.');return shuffle(group).slice(0,count)}));
}
