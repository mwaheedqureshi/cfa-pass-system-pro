import {render,screen,fireEvent} from '@testing-library/react';
import {describe,it,expect} from 'vitest';
import {InstrumentCovenantClassifier} from './InstrumentCovenantClassifier';
describe('InstrumentCovenantClassifier',()=>{
 it('updates labeled controls and explains the covenant',()=>{
  render(<InstrumentCovenantClassifier/>);
  fireEvent.change(screen.getByLabelText('Covenant action'),{target:{value:'negative-pledge'}});
  expect(screen.getByText('Covenant: Negative')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Embedded right'),{target:{value:'put'}});
  expect(screen.getByText('Holder may require redemption under the put terms.')).toBeInTheDocument();
 });
 it('reports invalid tenors and supports perpetual selection',()=>{
  render(<InstrumentCovenantClassifier/>);
  fireEvent.change(screen.getByLabelText('Remaining tenor (years)'),{target:{value:'4'}});
  expect(screen.getByRole('alert')).toHaveTextContent('Tenors must be finite');
  fireEvent.click(screen.getByLabelText('Perpetual bond'));
  expect(screen.getByText('Perpetual debt: no stated maturity')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
 });
});
