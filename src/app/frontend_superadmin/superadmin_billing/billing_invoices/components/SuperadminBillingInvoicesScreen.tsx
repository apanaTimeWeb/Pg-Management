'use client';
import { SuperadminBillingInvoicesList } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/components/SuperadminBillingInvoicesList';
import { SuperadminBillingInvoicesDetail } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/components/SuperadminBillingInvoicesDetail';
import { useSuperadminBillingInvoicesSelection } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/hooks/useSuperadminBillingInvoicesSelection';
import { SuperadminBillingInvoicesFixture } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/mocks/fixtures/SuperadminBillingInvoicesFixture';
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/SuperadminBillingInvoices.types';
export function SuperadminBillingInvoicesScreen({records=SuperadminBillingInvoicesFixture}:{records?:readonly SuperadminBillingInvoicesRecord[]}={}) {
  const { selected, select, clear } = useSuperadminBillingInvoicesSelection();
  return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration records from the existing source. Financial mutations, delivery and downloads are unavailable until the backend contract is verified.</p><div className="rounded-lg border border-border bg-card">{selected ? <SuperadminBillingInvoicesDetail selectedInvoice={selected} onBack={clear} /> : <SuperadminBillingInvoicesList records={records} onSelect={select} />}</div></section>;
}
