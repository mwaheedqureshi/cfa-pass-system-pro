import {render,screen,fireEvent,cleanup} from '@testing-library/react';
import {afterEach,describe,it,expect} from 'vitest';
import {MarketSegmentTradingNavigator} from './MarketSegmentTradingNavigator';
afterEach(cleanup);
describe('LM3 navigator interactions',()=>{
 it('shows hypothetical labels and a default investment-grade segment',()=>{render(<MarketSegmentTradingNavigator/>);expect(screen.getByText(/Hypothetical teaching screens/)).toBeInTheDocument();expect(screen.getByText(/Eligible under/)).toBeInTheDocument();expect(screen.getByText(/corporate · investment grade · intermediate/)).toBeInTheDocument()});
 it('updates rating, eligibility and secondary-market comparison',()=>{render(<MarketSegmentTradingNavigator/>);fireEvent.change(screen.getByLabelText('Credit rating'),{target:{value:'BB+'}});expect(screen.getByText(/Not eligible under/)).toBeInTheDocument();fireEvent.change(screen.getByLabelText('Market stage'),{target:{value:'secondary'}});expect(screen.getByText(/proceeds normally go to the seller/)).toBeInTheDocument();expect(screen.queryByLabelText('Primary transaction scenario')).not.toBeInTheDocument()});
 it('reports blank or negative maturity and recovers after correction',()=>{render(<MarketSegmentTradingNavigator/>);const years=screen.getByLabelText('Remaining maturity (years)');fireEvent.change(years,{target:{value:''}});expect(screen.getByRole('alert')).toBeInTheDocument();fireEvent.change(years,{target:{value:'-1'}});expect(screen.getByRole('alert')).toBeInTheDocument();fireEvent.change(years,{target:{value:'1'}});expect(screen.queryByRole('alert')).not.toBeInTheDocument()});
 it('exposes entry and retention controls only for the emerging sovereign profile',()=>{render(<MarketSegmentTradingNavigator/>);expect(screen.queryByLabelText('Membership test')).not.toBeInTheDocument();fireEvent.change(screen.getByLabelText('Hypothetical index'),{target:{value:'em-sovereign'}});expect(screen.getByLabelText('Membership test')).toBeInTheDocument()});
});
