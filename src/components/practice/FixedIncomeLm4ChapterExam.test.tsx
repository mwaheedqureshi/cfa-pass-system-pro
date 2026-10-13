import {render,screen,fireEvent,act,cleanup} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {describe,it,expect,beforeEach,afterEach,vi} from 'vitest';
import {ChapterExam} from './ChapterExam';
import bank from '../../data/questions/fixed-income-04-fixed-income-markets-for-corporate-issuers.json';
import type {Question} from '../../data/types';
import {selectFixedIncomeLm4Chapter,fixedIncomeLm4LessonId as id} from '../../services/fixedIncomeLm4ChapterService';
vi.mock('../../hooks/useProgress',()=>({useProgress:()=>({update:vi.fn()})}));
const key=`cfa-pass-chapter-exam-v1-${id}`;
const mount=()=>render(<MemoryRouter><ChapterExam questions={bank as unknown as Question[]} lessonId={id}/></MemoryRouter>);
describe('LM4 chapter exam integration',()=>{
 beforeEach(()=>localStorage.clear());afterEach(()=>{cleanup();vi.useRealTimers()});
 it('rejects a full saved draw that drops the repo and long-term outcome balance',()=>{
  localStorage.setItem(key,JSON.stringify({ids:bank.slice(0,12).map(q=>q.id),index:0,answers:[],remaining:1080,paused:false,mode:'timed'}));
  mount();expect(screen.getByRole('button',{name:'Start chapter exam'})).toBeInTheDocument();
 });
 it('starts a 12-question 18-minute exam excluding supplementary items',()=>{
  mount();expect(screen.getByText(/12 randomized questions/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Start chapter exam'}));
  expect(screen.getByText('Chapter exam · 1/12')).toBeInTheDocument();
  const saved=JSON.parse(localStorage.getItem(key)!);expect(saved.remaining).toBe(1080);
  expect(saved.ids.every((qid:string)=>bank.find(q=>q.id===qid)?.supplementary===false)).toBe(true);
 });
 it('pauses the timer and resumes saved state on reload',()=>{
  vi.useFakeTimers();const view=mount();fireEvent.click(screen.getByRole('button',{name:'Start chapter exam'}));
  act(()=>vi.advanceTimersByTime(2000));fireEvent.click(screen.getByRole('button',{name:'Pause'}));
  const remaining=JSON.parse(localStorage.getItem(key)!).remaining;
  act(()=>vi.advanceTimersByTime(5000));expect(JSON.parse(localStorage.getItem(key)!).remaining).toBe(remaining);
  view.unmount();mount();expect(screen.getByText(/Exam paused/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Resume'}));act(()=>vi.advanceTimersByTime(1000));expect(JSON.parse(localStorage.getItem(key)!).remaining).toBe(remaining-1);
 });
 it.each(['{broken',JSON.stringify({ids:['missing'],index:0,answers:[],remaining:1080,paused:false,mode:'timed'}),JSON.stringify({ids:['fi-lm4-q-001'],index:-1,answers:[],remaining:1080,paused:false,mode:'timed'})])('rejects corrupt or stale state without clearing other subjects: %s',raw=>{
  localStorage.setItem(key,raw);localStorage.setItem('frozen-subject-state','retained');mount();
  expect(screen.getByRole('button',{name:'Start chapter exam'})).toBeInTheDocument();expect(localStorage.getItem('frozen-subject-state')).toBe('retained');
 });
 it('finishes on timeout with outcome and confidence review',()=>{
  vi.useFakeTimers();const draw=selectFixedIncomeLm4Chapter(bank as unknown as Question[],()=>0.5);
  localStorage.setItem(key,JSON.stringify({ids:draw.map(q=>q.id),index:0,answers:[],remaining:1,paused:false,mode:'timed'}));
  mount();act(()=>vi.advanceTimersByTime(1000));expect(screen.getByText('Chapter exam complete')).toBeInTheDocument();expect(screen.getByText('Confidence breakdown')).toBeInTheDocument();
 });
 it('retains selected answer and confidence when paused and reloaded',()=>{
  const view=mount();fireEvent.click(screen.getByRole('button',{name:'Start chapter exam'}));
  const saved=JSON.parse(localStorage.getItem(key)!);const first=bank.find(q=>q.id===saved.ids[0])!;
  fireEvent.click(screen.getByRole('button',{name:new RegExp(first.choices[first.correctChoiceIndex].replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))}));
  fireEvent.click(screen.getByRole('button',{name:'confident'}));fireEvent.click(screen.getByRole('button',{name:'Pause'}));
  view.unmount();mount();fireEvent.click(screen.getByRole('button',{name:'Resume'}));
  expect(screen.getByRole('button',{name:'Next question'})).toBeEnabled();
  fireEvent.click(screen.getByRole('button',{name:'Next question'}));
  expect(screen.getByText('Chapter exam · 2/12')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(key)!).answers[0]).toMatchObject({questionId:first.id,correct:true,confidence:'confident'});
 });
 it('leaves time unchanged in untimed mode',()=>{
  vi.useFakeTimers();mount();fireEvent.click(screen.getByRole('button',{name:'Untimed'}));fireEvent.click(screen.getByRole('button',{name:'Start chapter exam'}));
  act(()=>vi.advanceTimersByTime(5000));expect(JSON.parse(localStorage.getItem(key)!).remaining).toBe(1080);
  expect(screen.queryByText(/remaining$/)).not.toBeInTheDocument();
 });
});
