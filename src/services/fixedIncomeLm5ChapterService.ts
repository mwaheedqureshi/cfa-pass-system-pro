import type {Question} from '../data/types';
export const fixedIncomeLm5LessonId='fixed-income-05-fixed-income-markets-for-government-issuers';
export const fixedIncomeLm5Outcomes=["describe funding choices by sovereign and non-sovereign governments, quasi-government entities, and supranational agencies", "contrast the issuance and trading of government and corporate fixed-income instruments"];
export const fixedIncomeLm5ChapterAllocation=[6,6] as const;
export function selectFixedIncomeLm5Chapter(questions:readonly Question[],random:()=>number=Math.random):Question[]{
 const official=questions.filter(q=>q.lessonId===fixedIncomeLm5LessonId&&q.officialModuleId==='FI-LM5'&&!q.supplementary);
 if(new Set(official.map(q=>q.id)).size!==official.length||official.some(q=>!fixedIncomeLm5Outcomes.includes(q.officialLearningOutcome??'')))throw new Error('LM5 requires unique official IDs and exact outcomes.');
 const shuffle=(items:Question[])=>{const out=[...items];for(let i=out.length-1;i>0;i--){const sample=random();if(!Number.isFinite(sample)||sample<0||sample>=1)throw new Error('Random sample must be in [0,1).');const j=Math.floor(sample*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
 return shuffle(fixedIncomeLm5Outcomes.flatMap((outcome,i)=>{const count=fixedIncomeLm5ChapterAllocation[i],group=official.filter(q=>q.officialLearningOutcome===outcome);if(group.length<count)throw new Error('Insufficient official-target questions for an LM5 outcome.');return shuffle(group).slice(0,count)}));
}
