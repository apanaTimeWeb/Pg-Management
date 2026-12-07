import { superadminSourceRouteHref } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_BILLING_TRANSACTIONS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  // Canonical capability route owns extracted-workflow dispatch, including archive precedence.
  redirect(superadminSourceRouteHref(SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.screen, params));
}
