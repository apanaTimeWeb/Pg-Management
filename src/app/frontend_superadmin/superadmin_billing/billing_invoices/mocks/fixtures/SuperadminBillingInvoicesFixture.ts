// Existing demonstration records extracted unchanged; never treat as live financial data.
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/superadmin_billing_invoices.types';
export const SuperadminBillingInvoicesFixture: readonly SuperadminBillingInvoicesRecord[] = [
    { id: 'INV-2026-1042', pg: 'Sunshine Boys PG (Rahul Sharma)', plan: 'Pro Plan (Yearly)', amount: '₹12,000', tax: '₹2,160', discount: '₹1,000', total: '₹13,160', date: '02 Oct 2026', status: 'Paid' },
    { id: 'INV-2026-1041', pg: 'Comfort Girls PG (Neha Verma)', plan: 'Basic Plan (Monthly)', amount: '₹1,500', tax: '₹270', discount: '₹0', total: '₹1,770', date: '01 Oct 2026', status: 'Pending' },
    { id: 'INV-2026-1040', pg: 'Elite Stay Co-ed (Amit Singh)', plan: 'Pro Plan (Monthly)', amount: '₹2,500', tax: '₹450', discount: '₹500', total: '₹2,450', date: '28 Sep 2026', status: 'Failed' },
  ];
