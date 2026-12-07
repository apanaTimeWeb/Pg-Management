import { resolveSuperadminSourceView, superadminExtractedWorkflowHref } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import SuperadminBillingTransactionsLegacyRecords from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingTransactionsLegacyRecords';
import { SuperadminBillingTransactionsRouteHost } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingTransactionsRouteHost';
import { SUPERADMIN_BILLING_TRANSACTIONS_ROUTES, SUPERADMIN_BILLING_TRANSACTIONS_SOURCE_TABS } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config';
import { SUPERADMIN_BILLING_INVOICES_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/config/superadmin_billing_invoices.url_config';
import { SUPERADMIN_BILLING_REFUNDS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/config/superadmin_billing_refunds.url_config';
export default async function SuperadminBillingTransactionsPage({searchParams}: {searchParams: Promise<Record<string,string|string[]|undefined>>}) {
  const params = await searchParams;
  const { workspace, tab } = resolveSuperadminSourceView(params, SUPERADMIN_BILLING_TRANSACTIONS_SOURCE_TABS);
  const destination = tab === 'invoices' ? SUPERADMIN_BILLING_INVOICES_ROUTES.root : tab === 'refunds' ? SUPERADMIN_BILLING_REFUNDS_ROUTES.root : null;
  if (workspace && destination) redirect(superadminExtractedWorkflowHref(destination, params));
  return <section className="space-y-4"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration screens; no live financial operations are connected.</p><Link className="underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" href={SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.screen+(workspace?'?view=records':'?view=workspace')}>{workspace?'Open archived sample records':'Open billing workspace'}</Link><Suspense fallback={<p role="status">Loading billing…</p>}>{!workspace?<SuperadminBillingTransactionsLegacyRecords/>:<SuperadminBillingTransactionsRouteHost tab={tab} navigation={{invoiceHref: SUPERADMIN_BILLING_INVOICES_ROUTES.root, refundHref: SUPERADMIN_BILLING_REFUNDS_ROUTES.root}}/>}</Suspense></section>;
}
