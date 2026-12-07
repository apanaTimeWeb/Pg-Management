import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import SuperadminBillingTransactionsLegacyRecords from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingTransactionsLegacyRecords';
import { SuperadminBillingTransactionsRouteHost } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingTransactionsRouteHost';
import { SUPERADMIN_BILLING_TRANSACTIONS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config';
import { SUPERADMIN_BILLING_INVOICES_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/config/superadmin_billing_invoices.url_config';
import { SUPERADMIN_BILLING_REFUNDS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/config/superadmin_billing_refunds.url_config';
export default async function SuperadminBillingTransactionsPage({searchParams}: {searchParams: Promise<Record<string,string|string[]|undefined>>}) {
  const params = await searchParams;
  const tab = typeof params.tab === 'string' ? params.tab : undefined;
  const destination = tab === 'invoices' ? SUPERADMIN_BILLING_INVOICES_ROUTES.root : tab === 'refunds' ? SUPERADMIN_BILLING_REFUNDS_ROUTES.root : null;
  if(destination) { const query=new URLSearchParams(); for(const [key,value] of Object.entries(params)) { if(key==='tab')continue; if(Array.isArray(value))value.forEach(v=>query.append(key,v)); else if(value!==undefined)query.set(key,value); } redirect(destination+(query.size?'?'+query.toString():'')); }
  const workspace=params.view!=='records'&&(params.view==='workspace'||params.tab===undefined||(typeof params.tab==='string'&&["transactions","subscriptions","failed","outstanding","reports","settlements","gateways"].includes(params.tab))); return <section className="space-y-4"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration screens; no live financial operations are connected.</p><Link className="underline" href={SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.screen+(workspace?'?view=records':'?view=workspace')}>{workspace?'Open archived sample records':'Open billing workspace'}</Link><Suspense fallback={<p role="status">Loading billing…</p>}>{!workspace?<SuperadminBillingTransactionsLegacyRecords/>:<SuperadminBillingTransactionsRouteHost tab={Array.isArray(params.tab) ? params.tab[0] : params.tab} navigation={{invoiceHref: SUPERADMIN_BILLING_INVOICES_ROUTES.root, refundHref: SUPERADMIN_BILLING_REFUNDS_ROUTES.root}}/>}</Suspense></section>;
}
