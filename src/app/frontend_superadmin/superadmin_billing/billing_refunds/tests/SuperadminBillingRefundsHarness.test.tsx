import {describe,expect,it} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import {SuperadminBillingRefundsHarness} from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/tests/harness/SuperadminBillingRefundsHarness';
describe('refund preview harness',()=>{it('renders source samples, then a genuinely empty local state',()=>{render(<SuperadminBillingRefundsHarness/>);expect(screen.getByText('REF-9021')).toBeTruthy();fireEvent.change(screen.getByLabelText('Preview scenario'),{target:{value:'EMPTY_DATA'}});expect(screen.getByText('No refund sample records available.')).toBeTruthy();expect(screen.queryByText('REF-9021')).toBeNull();});});

import { SuperadminBillingRefundsScreen } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/components/SuperadminBillingRefundsScreen';
import { SuperadminBillingRefundsFixture } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/mocks/fixtures/SuperadminBillingRefundsFixture';
it('reconciles selected details with replacement and removal of supplied records', () => {
  const {rerender} = render(<SuperadminBillingRefundsScreen records={SuperadminBillingRefundsFixture}/>);
  fireEvent.click(screen.getAllByRole('button',{name:'Process'})[0]!);
  expect(screen.getByText('Process Refund: REF-9021')).toBeTruthy();
  rerender(<SuperadminBillingRefundsScreen records={SuperadminBillingRefundsFixture.map(record => record.id === 'REF-9021' ? {...record, reason:'Updated refund reason'} : record)}/>);
  expect(screen.getByText('Updated refund reason', {exact:false})).toBeTruthy();
  rerender(<SuperadminBillingRefundsScreen records={[]}/>);
  expect(screen.queryByText('Process Refund: REF-9021')).toBeNull();
  expect(screen.getByText('No refund sample records available.')).toBeTruthy();
  rerender(<SuperadminBillingRefundsScreen records={SuperadminBillingRefundsFixture}/>);
  expect(screen.queryByText('Process Refund: REF-9021')).toBeNull();
});
