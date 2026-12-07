import {describe,expect,it} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import {SuperadminBillingInvoicesHarness} from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/tests/harness/SuperadminBillingInvoicesHarness';
describe('invoice preview harness',()=>{it('renders source samples, then a genuinely empty local state',()=>{render(<SuperadminBillingInvoicesHarness/>);expect(screen.getByText('INV-2026-1042')).toBeTruthy();fireEvent.change(screen.getByLabelText('Preview scenario'),{target:{value:'EMPTY_DATA'}});expect(screen.getByText('No invoice sample records available.')).toBeTruthy();expect(screen.queryByText('INV-2026-1042')).toBeNull();});});
