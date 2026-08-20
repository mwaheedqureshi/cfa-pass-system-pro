import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';

const root=process.cwd(),lessonId='equity-01-equity-instrument-features',los=['describe basic features and types of equity instruments','contrast features of publicly listed versus private equity securities'];
const readJson=async p=>JSON.parse(await readFile(path.join(root,p),'utf8'));
const [questions,cards,lesson,manifest,curriculum,topicPage,practice,flashcards,tools,search,packageJson]=await Promise.all([
 readJson('src/data/questions/equity-01-equity-instrument-features.json'),readJson('src/data/flashcards/equity-01-equity-instrument-features.json'),readFile(path.join(root,'public/content/equity/01-equity-instrument-features.md'),'utf8'),readFile(path.join(root,'src/content/lessonManifest.ts'),'utf8'),readFile(path.join(root,'src/content/equityCurriculum.ts'),'utf8'),readFile(path.join(root,'src/pages/TopicPage.tsx'),'utf8'),readFile(path.join(root,'src/pages/PracticePage.tsx'),'utf8'),readFile(path.join(root,'src/pages/FlashcardsPage.tsx'),'utf8'),readFile(path.join(root,'src/components/lessons/LessonInteractiveTools.tsx'),'utf8'),readFile(path.join(root,'src/hooks/useSearch.ts'),'utf8'),readJson('package.json')]);
const assert=(ok,message)=>{if(!ok)throw new Error(message)};
assert(packageJson.version==='1.10.1','package version must be 1.10.1');
assert(questions.length===40&&cards.length===40,'LM1 needs 40 questions and cards');
assert(questions.filter(x=>!x.supplementary).length===32&&cards.filter(x=>!x.supplementary).length===32,'official/supplementary split must be 32/8');
assert(JSON.stringify([0,1,2].map(i=>questions.filter(x=>x.correctChoiceIndex===i).length))==='[14,13,13]','answer balance must be 14/13/13');
for(const outcome of los){assert(questions.filter(x=>x.officialLearningOutcome===outcome).length===20,`question LOS gap: ${outcome}`);assert(cards.filter(x=>x.officialLearningOutcome===outcome).length===20,`card LOS gap: ${outcome}`)}
assert(new Set(questions.map(x=>x.id)).size===40&&new Set(cards.map(x=>x.id)).size===40,'duplicate LM1 IDs');
assert(questions.every(x=>x.lessonId===lessonId&&x.topicId==='equity-investments'&&x.officialModuleId==='EQ-LM1'&&x.choices.length===3&&x.correctChoiceIndex>=0&&x.correctChoiceIndex<3&&x.explanation.length>=35&&x.incorrectChoiceExplanations.length===3&&x.relatedFormulaIds.length===0),'invalid question metadata or content');
assert(cards.every(x=>x.lessonId===lessonId&&x.topicId==='equity-investments'&&x.officialModuleId==='EQ-LM1'&&x.front.length>8&&x.back.length>20),'invalid card metadata');
assert((lesson.match(/### Worked example /g)??[]).length===8,'lesson must contain 8 worked examples');
assert((lesson.match(/### Exhibit /g)??[]).length===11,'lesson must contain 11 exhibits');
assert(lesson.includes('LM1 introduces no production formula'),'zero-formula decision missing');
for(const text of [manifest,curriculum,topicPage,practice,flashcards,tools,search])assert(text.includes(lessonId),`integration missing for ${lessonId}`);
assert((curriculum.match(/,status:'verified'}/g)??[]).length===1&&(curriculum.match(/,status:'pending'}/g)??[]).length===11,'only Equity LM1 may be verified');
assert(!curriculum.includes("studyLessonId:'equity-02")&&!manifest.includes('equity-02-'),'LM2 production leakage');
const files=(await Promise.all(['public/content/equity','src/data/questions','src/data/flashcards'].map(async dir=>(await readdir(path.join(root,dir))).filter(x=>x.startsWith('equity-'))))).flat();
assert(files.length===2,'unexpected Equity JSON production asset count');
const published=[lesson,JSON.stringify(questions),JSON.stringify(cards),curriculum,topicPage,tools];
const malformed=['\u00c3\u00a2','\u00c3\u0192','\u00c3\u201a','\u00ef\u00bf\u00bd','\ufffd'];
assert(malformed.every(sequence=>published.every(text=>!text.includes(sequence))),'malformed UTF-8 in published Equity assets');
console.log('Equity LM1 content valid: 1/12 modules, 2 LOS, 40 questions (32/8), 40 flashcards (32/8), 0 formulas, 1 tool, 8 examples, and 11 exhibits.');
