import {describe,expect,it} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import {SuperadminBillingRefundsHarness} from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/tests/harness/SuperadminBillingRefundsHarness';
describe('refund preview harness',()=>{it('renders source samples, then a genuinely empty local state',()=>{render(<SuperadminBillingRefundsHarness/>);expect(screen.getByText('REF-9021')).toBeTruthy();fireEvent.change(screen.getByLabelText('Preview scenario'),{target:{value:'EMPTY_DATA'}});expect(screen.getByText('No refund sample records available.')).toBeTruthy();expect(screen.queryByText('REF-9021')).toBeNull();});});
