'use client';
import { Suspense } from 'react';
import { SuperadminBillingTransactionsMain } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingTransactionsMain';

// Existing source preview, not a real API or permission test.
// The preview receives the actual route input and navigation callback, without Next router context.
import type { SuperadminBillingTransactionsHostInput } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/contracts/host-stubs';
export function SuperadminBillingTransactionsPreviewHarness(input: Pick<SuperadminBillingTransactionsHostInput, 'tab' | 'onNavigate' | 'onViewChange'>) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminBillingTransactionsMain {...input} navigation={{invoiceHref: '/frontend_superadmin/superadmin_billing/billing_invoices', refundHref: '/frontend_superadmin/superadmin_billing/billing_refunds'}}/></Suspense>;
}
