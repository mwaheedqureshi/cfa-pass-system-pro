import {useEffect,useState} from 'react';
import {fixedIncomeLessonIds} from '../content/fixedIncomeCurriculum';
import {economicsLessonIds} from '../content/economicsCurriculum';
import {fsaLessonIds} from '../content/fsaCurriculum';
import {corporateIssuersLessonIds} from '../content/corporateIssuersCurriculum';
import {equityLessonIds} from '../content/equityCurriculum';

const questionModules=import.meta.glob('../data/questions/*.json');
const cardModules=import.meta.glob('../data/flashcards/*.json');
const formulaModules=import.meta.glob('../data/formulas/*.json');
type Classified={officialModuleId?:string;lessonId?:string;relatedLessonId?:string;supplementary?:boolean};
async function load(modules:Record<string,()=>Promise<unknown>>){const loaded=await Promise.all(Object.values(modules).map(fn=>fn()));return loaded.flatMap(module=>(module as {default:Classified[]}).default??[])}
const countOfficial=(items:Classified[],ids:string[])=>items.filter(item=>ids.includes(item.lessonId??item.relatedLessonId??'')&&item.supplementary!==true).length;

export function useContentStats(){
 const[state,setState]=useState({questions:0,flashcards:0,formulas:0,officialQuantQuestions:0,officialQuantFlashcards:0,officialQuantFormulas:0,officialEconomicsQuestions:0,officialEconomicsFlashcards:0,officialEconomicsFormulas:0,officialFsaQuestions:0,officialFsaFlashcards:0,officialFsaFormulas:0,officialCorporateIssuersQuestions:0,officialCorporateIssuersFlashcards:0,officialCorporateIssuersFormulas:0,officialEquityQuestions:0,officialEquityFlashcards:0,officialEquityFormulas:0,officialFixedIncomeQuestions:0,officialFixedIncomeFlashcards:0,officialFixedIncomeFormulas:0,loading:true});
 useEffect(()=>{let active=true;Promise.all([load(questionModules),load(cardModules),load(formulaModules)]).then(([questions,flashcards,formulas])=>{if(!active)return;const quant=(items:Classified[])=>items.filter(item=>item.officialModuleId?.startsWith('QM-LM')&&item.supplementary!==true).length;setState({questions:questions.length,flashcards:flashcards.length,formulas:formulas.length,officialQuantQuestions:quant(questions),officialQuantFlashcards:quant(flashcards),officialQuantFormulas:quant(formulas),officialEconomicsQuestions:countOfficial(questions,economicsLessonIds),officialEconomicsFlashcards:countOfficial(flashcards,economicsLessonIds),officialEconomicsFormulas:countOfficial(formulas,economicsLessonIds),officialFsaQuestions:countOfficial(questions,fsaLessonIds),officialFsaFlashcards:countOfficial(flashcards,fsaLessonIds),officialFsaFormulas:countOfficial(formulas,fsaLessonIds),officialCorporateIssuersQuestions:countOfficial(questions,corporateIssuersLessonIds),officialCorporateIssuersFlashcards:countOfficial(flashcards,corporateIssuersLessonIds),officialCorporateIssuersFormulas:countOfficial(formulas,corporateIssuersLessonIds),officialEquityQuestions:countOfficial(questions,equityLessonIds),officialEquityFlashcards:countOfficial(flashcards,equityLessonIds),officialEquityFormulas:countOfficial(formulas,equityLessonIds),officialFixedIncomeQuestions:countOfficial(questions,fixedIncomeLessonIds),officialFixedIncomeFlashcards:countOfficial(flashcards,fixedIncomeLessonIds),officialFixedIncomeFormulas:countOfficial(formulas,fixedIncomeLessonIds),loading:false})});return()=>{active=false}},[]);
 return state;
}
