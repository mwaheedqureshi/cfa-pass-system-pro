import type {Flashcard,Formula,Question} from '../data/types';
// Literal dynamic imports keep Fixed Income banks out of the initial application chunk.
// Existing item IDs and ordering are retained; the new bank is prepended.
export async function loadFixedIncomeQuestions():Promise<Question[]>{
 const modules=await Promise.all([
  import('../data/questions/fixed-income-05-fixed-income-markets-for-government-issuers.json'),
  import('../data/questions/fixed-income-04-fixed-income-markets-for-corporate-issuers.json'),
  import('../data/questions/fixed-income-03-fixed-income-issuance-and-trading.json'),
  import('../data/questions/fixed-income-02-fixed-income-cash-flows-and-types.json'),
  import('../data/questions/fixed-income-01-fixed-income-instrument-features.json')]);
 return modules.flatMap(m=>m.default) as unknown as Question[];
}
export async function loadFixedIncomeCards():Promise<Flashcard[]>{
 const modules=await Promise.all([
  import('../data/flashcards/fixed-income-05-fixed-income-markets-for-government-issuers.json'),
  import('../data/flashcards/fixed-income-04-fixed-income-markets-for-corporate-issuers.json'),
  import('../data/flashcards/fixed-income-03-fixed-income-issuance-and-trading.json'),
  import('../data/flashcards/fixed-income-02-fixed-income-cash-flows-and-types.json'),
  import('../data/flashcards/fixed-income-01-fixed-income-instrument-features.json')]);
 return modules.flatMap(m=>m.default) as Flashcard[];
}
export async function loadFixedIncomeFormulas():Promise<Formula[]>{
 const modules=await Promise.all([import('../data/formulas/fixed-income-04-fixed-income-markets-for-corporate-issuers.json'),import('../data/formulas/fixed-income-02-fixed-income-cash-flows-and-types.json')]);
 return modules.flatMap(m=>m.default as unknown as Formula[]);
}
