'use client';
import { SuperadminBillingRefundsList } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/components/SuperadminBillingRefundsList';
import { SuperadminBillingRefundsDetail } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/components/SuperadminBillingRefundsDetail';
import { useSuperadminBillingRefundsSelection } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/hooks/useSuperadminBillingRefundsSelection';
import { SuperadminBillingRefundsFixture } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/mocks/fixtures/SuperadminBillingRefundsFixture';
import type { SuperadminBillingRefundsRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/types/SuperadminBillingRefunds.types';
export function SuperadminBillingRefundsScreen({records=SuperadminBillingRefundsFixture}:{records?:readonly SuperadminBillingRefundsRecord[]}={}) {
  const { selected, select, clear } = useSuperadminBillingRefundsSelection();
  return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration records from the existing source. Financial mutations, delivery and downloads are unavailable until the backend contract is verified.</p><div className="rounded-lg border border-border bg-card">{selected ? <SuperadminBillingRefundsDetail selectedRefund={selected} onBack={clear} /> : <SuperadminBillingRefundsList records={records} onSelect={select} />}</div></section>;
}
