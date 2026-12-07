import {describe,expect,it} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import {SuperadminDataGovernanceDuplicatesHarness} from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/tests/harness/SuperadminDataGovernanceDuplicatesHarness';
describe('duplicate review standalone preview',()=>{it('shows the example only after review and never enables merge',()=>{render(<SuperadminDataGovernanceDuplicatesHarness/>);fireEvent.click(screen.getByRole('button',{name:'Preview Global Scan'}));expect(screen.getByText('Sample: 1 Potential Duplicate Set')).toBeTruthy();expect((screen.getByRole('button',{name:'Merge into Record A (unavailable)'}) as HTMLButtonElement).disabled).toBe(true);fireEvent.click(screen.getByRole('button',{name:'Return to detection'}));expect(screen.getByRole('button',{name:'Preview Global Scan'})).toBeTruthy();});});

it('exposes the current duplicate review stage through pressed button state', () => {
  render(<SuperadminDataGovernanceDuplicatesHarness/>);
  expect(screen.getByRole('button',{name:'1. Detect'}).getAttribute('aria-pressed')).toBe('true');
  fireEvent.click(screen.getByRole('button',{name:'2. Review & Merge'}));
  expect(screen.getByRole('button',{name:'2. Review & Merge'}).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('button',{name:'1. Detect'}).getAttribute('aria-pressed')).toBe('false');
});
