import {render,screen,fireEvent,cleanup} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {afterEach,describe,it,expect,vi} from 'vitest';
import {PracticePage} from './PracticePage';
import {FlashcardsPage} from './FlashcardsPage';
import {FormulaPage} from './FormulaPage';
import {useSearch} from '../hooks/useSearch';
vi.mock('../hooks/useProgress',()=>({useProgress:()=>({progress:{quizAttempts:[],flashcardReviews:{}},update:vi.fn()})}));
afterEach(()=>{cleanup();vi.unstubAllGlobals();localStorage.clear()});
const ids=['fixed-income-01-fixed-income-instrument-features','fixed-income-02-fixed-income-cash-flows-and-types','fixed-income-03-fixed-income-issuance-and-trading'];
describe('Fixed Income routes after dynamic bank loading',()=>{
 it.each(ids)('loads practice and exact chapter configuration for %s',async id=>{render(<MemoryRouter initialEntries={['/practice?lesson='+id+'&mode=chapter-exam']}><PracticePage/></MemoryRouter>);expect(await screen.findByRole('button',{name:'Start chapter exam'})).toBeInTheDocument();expect(screen.getByText(/12 randomized questions/)).toBeInTheDocument()});
 it('initializes the full LM1 deck then switches to LM2 and LM3 without empty-state loss',async()=>{render(<MemoryRouter initialEntries={['/flashcards?lesson='+ids[0]]}><FlashcardsPage/></MemoryRouter>);expect(await screen.findByText('1 / 40')).toBeInTheDocument();fireEvent.change(screen.getByLabelText('Flashcard module'),{target:{value:ids[1]}});expect(screen.getByText('1 / 50')).toBeInTheDocument();fireEvent.change(screen.getByLabelText('Flashcard module'),{target:{value:ids[2]}});expect(screen.getByText('1 / 45')).toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:'Show answer'}));expect(screen.getByRole('button',{name:'good'})).toBeInTheDocument()});
 it('retains the shared loan-payment formula in LM2 and explains zero formulas for LM3',async()=>{render(<MemoryRouter initialEntries={['/formulas?lesson='+ids[1]]}><FormulaPage/></MemoryRouter>);expect(await screen.findByRole('heading',{name:'Floating-rate coupon reset'})).toBeInTheDocument();expect(document.getElementById('loan-payment-04')).toBeInTheDocument();fireEvent.change(screen.getByLabelText('Formula module'),{target:{value:ids[2]}});expect(screen.getByText(/LM3 introduces market segments/)).toBeInTheDocument();expect(document.getElementById('loan-payment-04')).not.toBeInTheDocument()});
 it('indexes dynamically loaded banks and resolves question, card and tool links',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,text:async()=>'Primary market issuance and trading.'}));function SearchResults(){const results=useSearch('primary');return <>{results.map(r=><a key={r.category+r.to+r.title} href={r.to}>{r.category+': '+r.title}</a>)}</>};render(<SearchResults/>);expect((await screen.findAllByRole('link')).some(a=>a.getAttribute('href')?.includes(ids[2]))).toBe(true);expect(await screen.findByText(/Tools: Market segment and trading navigator/)).toBeInTheDocument()});
});
