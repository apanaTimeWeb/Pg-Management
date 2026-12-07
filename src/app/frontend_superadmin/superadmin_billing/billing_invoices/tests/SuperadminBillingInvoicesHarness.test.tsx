import {describe,expect,it} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import {SuperadminBillingInvoicesHarness} from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/tests/harness/SuperadminBillingInvoicesHarness';
describe('invoice preview harness',()=>{it('renders source samples, then a genuinely empty local state',()=>{render(<SuperadminBillingInvoicesHarness/>);expect(screen.getByText('INV-2026-1042')).toBeTruthy();fireEvent.change(screen.getByLabelText('Preview scenario'),{target:{value:'EMPTY_DATA'}});expect(screen.getByText('No invoice sample records available.')).toBeTruthy();expect(screen.queryByText('INV-2026-1042')).toBeNull();});});

import { SuperadminBillingInvoicesScreen } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/components/SuperadminBillingInvoicesScreen';
import { SuperadminBillingInvoicesFixture } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/mocks/fixtures/SuperadminBillingInvoicesFixture';
it('reconciles selected details with replacement and removal of supplied records', () => {
  const {rerender} = render(<SuperadminBillingInvoicesScreen records={SuperadminBillingInvoicesFixture}/>);
  fireEvent.click(screen.getByRole('button',{name:'View Details for INV-2026-1042'}));
  expect(screen.getByText('Invoice: INV-2026-1042')).toBeTruthy();
  rerender(<SuperadminBillingInvoicesScreen records={SuperadminBillingInvoicesFixture.map(record => record.id === 'INV-2026-1042' ? {...record, pg:'Updated invoice recipient'} : record)}/>);
  expect(screen.getByText('Updated invoice recipient', {exact:true})).toBeTruthy();
  rerender(<SuperadminBillingInvoicesScreen records={[]}/>);
  expect(screen.queryByText('Invoice: INV-2026-1042')).toBeNull();
  expect(screen.getByText('No invoice sample records available.')).toBeTruthy();
  rerender(<SuperadminBillingInvoicesScreen records={SuperadminBillingInvoicesFixture}/>);
  expect(screen.queryByText('Invoice: INV-2026-1042')).toBeNull();
});

it('filters existing invoice numbers and distinguishes no match from empty data', () => {
  render(<SuperadminBillingInvoicesScreen records={SuperadminBillingInvoicesFixture}/>);
  const search = screen.getByLabelText('Search sample invoice number');
  fireEvent.change(search,{target:{value:'  inv-2026-1041  '}});
  expect(screen.getByText('INV-2026-1041')).toBeTruthy();
  expect(screen.queryByText('INV-2026-1042')).toBeNull();
  fireEvent.change(search,{target:{value:'not-present'}});
  expect(screen.getByText('No matching sample invoices.')).toBeTruthy();
  fireEvent.change(search,{target:{value:''}});
  expect(screen.getByText('INV-2026-1042')).toBeTruthy();
});

it('keeps invoice actions accessible and unavailable without financial services', () => {
  render(<SuperadminBillingInvoicesScreen records={SuperadminBillingInvoicesFixture}/>);
  expect((screen.getByRole('button',{name:'Download INV-2026-1042 unavailable'}) as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(screen.getByRole('button',{name:'View Details for INV-2026-1042'}));
  expect(screen.getByRole('columnheader',{name:'Description'})).toBeTruthy();
  expect((screen.getByRole('button',{name:'Download PDF'}) as HTMLButtonElement).disabled).toBe(true);
});

it('has a keyboard-focusable labeled financial scroll region and frozen identifier header', () => {
  render(<SuperadminBillingInvoicesScreen records={SuperadminBillingInvoicesFixture}/>);
  expect(screen.getByRole('region',{name:'Invoices table scroll area'}).getAttribute('tabindex')).toBe('0');
  expect(screen.getByRole('table',{name:'Invoices'})).toBeTruthy();
  expect(screen.getByRole('columnheader',{name:'Invoice Info'}).classList.contains('sticky')).toBe(true);
});
