'use client';
import { Suspense } from 'react';
import { SuperadminBillingTransactionsMain } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingTransactionsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminBillingTransactionsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminBillingTransactionsMain navigation={{invoiceHref: '/frontend_superadmin/superadmin_billing/billing_invoices', refundHref: '/frontend_superadmin/superadmin_billing/billing_refunds'}}/></Suspense>;
}
