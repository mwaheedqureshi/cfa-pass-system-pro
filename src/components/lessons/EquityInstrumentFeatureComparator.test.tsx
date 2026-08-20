import {fireEvent,render,screen} from '@testing-library/react';
import {describe,expect,it} from 'vitest';
import {EquityInstrumentFeatureComparator,equityProfiles} from './EquityInstrumentFeatureComparator';

describe('Equity Instrument Feature Comparator',()=>{
 it('compares claim type and ownership setting deterministically',()=>{render(<EquityInstrumentFeatureComparator/>);expect(screen.getAllByText('Public common equity').length).toBeGreaterThan(0);expect(screen.getByText(/Broad residual upside/)).toBeInTheDocument();fireEvent.change(screen.getByLabelText('First equity profile'),{target:{value:'common-private'}});expect(screen.getByText(/concentrated control potential/)).toBeInTheDocument();expect(equityProfiles['common-private'].liquidity).toContain('negotiated')});
 it('keeps preferred priority behind creditors and avoids voting-process mechanics',()=>{render(<EquityInstrumentFeatureComparator/>);expect(screen.getAllByText('Ahead of common; behind creditors').length).toBeGreaterThan(0);expect(screen.queryByText(/proxy advisor/i)).not.toBeInTheDocument()});
});
