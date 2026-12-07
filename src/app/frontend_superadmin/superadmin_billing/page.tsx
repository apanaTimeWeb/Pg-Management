// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_BILLING_TRANSACTIONS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config';
import { SUPERADMIN_BILLING_INVOICES_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/config/superadmin_billing_invoices.url_config';
import { SUPERADMIN_BILLING_REFUNDS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/config/superadmin_billing_refunds.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const tab = query.get('tab');
  const destination = tab === 'invoices' ? SUPERADMIN_BILLING_INVOICES_ROUTES.root : tab === 'refunds' ? SUPERADMIN_BILLING_REFUNDS_ROUTES.root : null;
  if(destination) {query.delete('tab'); redirect(destination+(query.size?'?'+query.toString():''));}
  const suffix = query.toString();
  redirect(SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.screen + (suffix ? '?' + suffix : ''));
}
