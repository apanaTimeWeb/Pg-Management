'use client';
import { useRouter } from 'next/navigation';
import { SuperadminBillingTransactionsMain } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/components/SuperadminBillingTransactionsMain';
import type { SuperadminBillingTransactionsHostInput } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/contracts/host-stubs';

export function SuperadminBillingTransactionsRouteHost(input: Omit<SuperadminBillingTransactionsHostInput, 'onNavigate'>) {
  const router = useRouter();
  return <SuperadminBillingTransactionsMain {...input} onNavigate={href => router.push(href)}/>;
}
