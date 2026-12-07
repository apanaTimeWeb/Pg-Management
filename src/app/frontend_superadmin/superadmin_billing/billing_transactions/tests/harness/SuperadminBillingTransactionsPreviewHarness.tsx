'use client';
import { Suspense } from 'react';
import { SuperadminBillingPaymentsMain } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingPaymentsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminBillingTransactionsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminBillingPaymentsMain navigation={{invoiceHref: '/frontend_superadmin/superadmin_billing/billing_invoices', refundHref: '/frontend_superadmin/superadmin_billing/billing_refunds'}}/></Suspense>;
}
