import type {Question} from '../data/types';
export const fixedIncomeLm3LessonId='fixed-income-03-fixed-income-issuance-and-trading';
export const fixedIncomeLm3Outcomes=['describe fixed-income market segments and their issuer and investor participants','describe types of fixed-income indexes','compare primary and secondary fixed-income markets to equity markets'];
export function selectFixedIncomeLm3Chapter(questions:readonly Question[],random:()=>number=Math.random):Question[]{
 const official=questions.filter(q=>q.lessonId===fixedIncomeLm3LessonId&&q.officialModuleId==='FI-LM3'&&!q.supplementary);
 if(new Set(official.map(q=>q.id)).size!==official.length||official.some(q=>!fixedIncomeLm3Outcomes.includes(q.officialLearningOutcome??'')))throw new Error('LM3 requires unique official IDs and exact outcomes.');
 const shuffle=(items:Question[])=>{const out=[...items];for(let i=out.length-1;i>0;i--){const sample=random();if(!Number.isFinite(sample)||sample<0||sample>=1)throw new Error('Random sample must be in [0,1).');const j=Math.floor(sample*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
 return shuffle(fixedIncomeLm3Outcomes.flatMap(outcome=>{const group=official.filter(q=>q.officialLearningOutcome===outcome);if(group.length<4)throw new Error('Insufficient official-target questions for an LM3 outcome.');return shuffle(group).slice(0,4)}));
}
