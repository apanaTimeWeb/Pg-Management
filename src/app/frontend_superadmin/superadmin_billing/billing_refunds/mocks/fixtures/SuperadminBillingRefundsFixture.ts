// Existing demonstration records extracted unchanged; never treat as live financial data.
import type { SuperadminBillingRefundsRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/types/superadmin_billing_refunds.types';
export const SuperadminBillingRefundsFixture: readonly SuperadminBillingRefundsRecord[] = [
    { id: 'REF-9021', invoiceId: 'INV-2026-1035', pg: 'Grand Stay PG', amount: '₹2,450', requestDate: '01 Oct 2026', reason: 'Double Charge', status: 'Review' },
    { id: 'REF-9020', invoiceId: 'INV-2026-1012', pg: 'City Center PG', amount: '₹13,160', requestDate: '25 Sep 2026', reason: 'Cancellation within 7 days', status: 'Approved' },
  ];
