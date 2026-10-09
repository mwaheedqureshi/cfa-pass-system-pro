import type {Question} from '../data/types';
export const fixedIncomeLm1LessonId='fixed-income-01-fixed-income-instrument-features';
export function selectFixedIncomeLm1Chapter(questions:readonly Question[],random:()=>number=Math.random):Question[]{
 const official=questions.filter(q=>q.lessonId===fixedIncomeLm1LessonId&&q.officialModuleId==='FI-LM1'&&!q.supplementary);
 const outcomes=[...new Set(official.map(q=>q.officialLearningOutcome))];
 if(outcomes.length!==2||outcomes.some(o=>!o)||new Set(official.map(q=>q.id)).size!==official.length)throw new Error('LM1 requires two outcomes and unique question IDs.');
 const shuffle=(list:Question[])=>{
  const result=[...list];
  for(let i=result.length-1;i>0;i--){const sample=random();if(!Number.isFinite(sample)||sample<0||sample>=1)throw new Error('Random sample must be in [0,1).');const j=Math.floor(sample*(i+1));[result[i],result[j]]=[result[j],result[i]]}
  return result;
 };
 const selected=outcomes.flatMap(outcome=>{
  const group=official.filter(q=>q.officialLearningOutcome===outcome);
  if(group.length<6)throw new Error('Each LM1 outcome needs at least six official-target questions.');
  return shuffle(group).slice(0,6);
 });
 return shuffle(selected);
}
