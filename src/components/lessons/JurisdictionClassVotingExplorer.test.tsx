import {fireEvent,render,screen} from '@testing-library/react';
import {describe,expect,it} from 'vitest';
import {accessRoutes,JurisdictionClassVotingExplorer,votingControl,votingStages} from './JurisdictionClassVotingExplorer';

describe('JurisdictionClassVotingExplorer',()=>{
 it('models voting control from class rights',()=>{expect(votingControl(8,10,40)).toBeCloseTo(2/3);expect(votingControl(0,0,0)).toBe(0)});
 it('defines every mapped access route and voting participant stage',()=>{expect(Object.keys(accessRoutes)).toHaveLength(4);expect(Object.keys(votingStages)).toHaveLength(5)});
 it('distinguishes sponsored and unsponsored voting rights',()=>{render(<JurisdictionClassVotingExplorer/>);expect(screen.getByText(/normally receives underlying shareholder rights/i)).toBeInTheDocument();fireEvent.change(screen.getByLabelText('Equity access route'),{target:{value:'unsponsored-dr'}});expect(screen.getByText(/Depositary bank retains/i)).toBeInTheDocument()});
 it('updates the voting chain explanation',()=>{render(<JurisdictionClassVotingExplorer/>);fireEvent.change(screen.getByLabelText('Voting process stage'),{target:{value:'count'}});expect(screen.getByText(/Tabulator or registrar/i)).toBeInTheDocument()});
 it('updates dual-class control accessibly',()=>{render(<JurisdictionClassVotingExplorer/>);fireEvent.change(screen.getByLabelText('Votes per insider share'),{target:{value:'1'}});expect(screen.getByText(/16.7%/)).toBeInTheDocument();expect(screen.getByText(/does not provide majority/i)).toBeInTheDocument()});
});
