import type {Question} from '../data/types';
export const fixedIncomeLm4LessonId='fixed-income-04-fixed-income-markets-for-corporate-issuers';
export const fixedIncomeLm4Outcomes=['compare short-term funding alternatives available to corporations and financial institutions','describe repurchase agreements (repos), their uses, and their benefits and risks','contrast the long-term funding of investment-grade versus high-yield corporate issuers'];
export const fixedIncomeLm4ChapterAllocation=[3,6,3] as const;
export function selectFixedIncomeLm4Chapter(questions:readonly Question[],random:()=>number=Math.random):Question[]{
 const official=questions.filter(q=>q.lessonId===fixedIncomeLm4LessonId&&q.officialModuleId==='FI-LM4'&&!q.supplementary);
 if(new Set(official.map(q=>q.id)).size!==official.length||official.some(q=>!fixedIncomeLm4Outcomes.includes(q.officialLearningOutcome??'')))throw new Error('LM4 requires unique official IDs and exact outcomes.');
 const shuffle=(items:Question[])=>{const out=[...items];for(let i=out.length-1;i>0;i--){const sample=random();if(!Number.isFinite(sample)||sample<0||sample>=1)throw new Error('Random sample must be in [0,1).');const j=Math.floor(sample*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
 return shuffle(fixedIncomeLm4Outcomes.flatMap((outcome,i)=>{const count=fixedIncomeLm4ChapterAllocation[i],group=official.filter(q=>q.officialLearningOutcome===outcome);if(group.length<count)throw new Error('Insufficient official-target questions for an LM4 outcome.');return shuffle(group).slice(0,count)}));
}
