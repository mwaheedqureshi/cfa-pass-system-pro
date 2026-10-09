import {render,screen,fireEvent} from '@testing-library/react';
import {describe,it,expect} from 'vitest';
import {CashFlowContingencyExplorer} from './CashFlowContingencyExplorer';
describe('CashFlowContingencyExplorer',()=>{
 it('renders a labeled schedule and supports partial amortization',()=>{
  render(<CashFlowContingencyExplorer/>);expect(screen.getByRole('table')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Cash flow structure'),{target:{value:'partial'}});
  expect(screen.getByLabelText('Final balloon (currency units)')).toHaveValue(600);
  expect(screen.getByText('820.05')).toBeInTheDocument();
 });
 it('shows invalid input feedback without a misleading result',()=>{
  render(<CashFlowContingencyExplorer/>);fireEvent.change(screen.getByLabelText('Payment periods'),{target:{value:'0'}});
  expect(screen.getByRole('alert')).toHaveTextContent('Periods must be');expect(screen.queryByRole('table')).not.toBeInTheDocument();
 });
 it('shows conversion ratio/value and coupon reset units',()=>{
  render(<CashFlowContingencyExplorer/>);fireEvent.change(screen.getByLabelText('Contingent right'),{target:{value:'conversion'}});
  expect(screen.getByText(/Conversion ratio: 30.000000 shares; conversion value: 1500.00/)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Cash flow structure'),{target:{value:'floating'}});
  expect(screen.getByText(/Reset annual coupon: 1.000%/)).toBeInTheDocument();
 });
 it('explains index adjustment and assumed floor separately',()=>{
  render(<CashFlowContingencyExplorer/>);fireEvent.change(screen.getByLabelText('Cash flow structure'),{target:{value:'indexed'}});
  expect(screen.getByText(/Adjusted principal: 1224.00; next coupon: 24.48/)).toBeInTheDocument();
  expect(screen.queryByRole('table')).not.toBeInTheDocument();
 });
});
