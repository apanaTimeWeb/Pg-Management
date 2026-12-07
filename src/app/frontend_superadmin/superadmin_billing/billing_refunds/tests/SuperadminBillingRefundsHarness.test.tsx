import {describe,expect,it} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import {SuperadminBillingRefundsHarness} from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/tests/harness/SuperadminBillingRefundsHarness';
describe('refund preview harness',()=>{it('renders source samples, then a genuinely empty local state',()=>{render(<SuperadminBillingRefundsHarness/>);expect(screen.getByText('REF-9021')).toBeTruthy();fireEvent.change(screen.getByLabelText('Preview scenario'),{target:{value:'EMPTY_DATA'}});expect(screen.getByText('No refund sample records available.')).toBeTruthy();expect(screen.queryByText('REF-9021')).toBeNull();});});

import { SuperadminBillingRefundsScreen } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/components/SuperadminBillingRefundsScreen';
import { SuperadminBillingRefundsFixture } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/mocks/fixtures/SuperadminBillingRefundsFixture';
it('reconciles selected details with replacement and removal of supplied records', () => {
  const {rerender} = render(<SuperadminBillingRefundsScreen records={SuperadminBillingRefundsFixture}/>);
  fireEvent.click(screen.getByRole('button',{name:'Process REF-9021 preview'}));
  expect(screen.getByText('Process Refund: REF-9021')).toBeTruthy();
  rerender(<SuperadminBillingRefundsScreen records={SuperadminBillingRefundsFixture.map(record => record.id === 'REF-9021' ? {...record, reason:'Updated refund reason'} : record)}/>);
  expect(screen.getByText('Updated refund reason', {exact:false})).toBeTruthy();
  rerender(<SuperadminBillingRefundsScreen records={[]}/>);
  expect(screen.queryByText('Process Refund: REF-9021')).toBeNull();
  expect(screen.getByText('No refund sample records available.')).toBeTruthy();
  rerender(<SuperadminBillingRefundsScreen records={SuperadminBillingRefundsFixture}/>);
  expect(screen.queryByText('Process Refund: REF-9021')).toBeNull();
});

it('labels preview-only review notes and leaves financial mutations disabled', () => {
  render(<SuperadminBillingRefundsScreen records={SuperadminBillingRefundsFixture}/>);
  fireEvent.click(screen.getByRole('button',{name:'Process REF-9021 preview'}));
  expect(screen.getByLabelText('Local refund review notes')).toBeTruthy();
  expect(screen.getByText('Local preview only. Notes and notification selection are not saved or sent.')).toBeTruthy();
  expect((screen.getByRole('button',{name:'Approve Refund'}) as HTMLButtonElement).disabled).toBe(true);
  expect((screen.getByRole('button',{name:'Reject Request'}) as HTMLButtonElement).disabled).toBe(true);
});

it('has a keyboard-focusable labeled refund scroll region and frozen identifier header', () => {
  render(<SuperadminBillingRefundsScreen records={SuperadminBillingRefundsFixture}/>);
  expect(screen.getByRole('region',{name:'Refund Requests table scroll area'}).getAttribute('tabindex')).toBe('0');
  expect(screen.getByRole('table',{name:'Refund Requests'})).toBeTruthy();
  expect(screen.getByRole('columnheader',{name:'Refund ID'}).classList.contains('sticky')).toBe(true);
});
