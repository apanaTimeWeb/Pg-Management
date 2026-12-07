'use client';
import { useRouter } from 'next/navigation';
import { SUPERADMIN_BILLING_TRANSACTIONS_ROUTES, SUPERADMIN_BILLING_TRANSACTIONS_LOCAL_TABS } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config';
import { SuperadminBillingTransactionsMain } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingTransactionsMain';
import type { SuperadminBillingTransactionsHostInput } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/contracts/host-stubs';

export function SuperadminBillingTransactionsRouteHost(input: Omit<SuperadminBillingTransactionsHostInput, 'onNavigate' | 'onViewChange'>) {
  const router = useRouter();
  return <SuperadminBillingTransactionsMain {...input} onNavigate={href => router.push(href)} onViewChange={next => {
    if (SUPERADMIN_BILLING_TRANSACTIONS_LOCAL_TABS.some(tab => tab === next)) router.push(SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.screen + '?view=workspace&tab=' + encodeURIComponent(next));
  }}/>;
}
