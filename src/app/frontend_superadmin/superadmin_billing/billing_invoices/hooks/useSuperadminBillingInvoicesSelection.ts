'use client';
import { useEffect, useState } from 'react';
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/superadmin_billing_invoices.types';
export function useSuperadminBillingInvoicesSelection(records?: readonly SuperadminBillingInvoicesRecord[]) {
  const [snapshot, setSelected] = useState<SuperadminBillingInvoicesRecord | null>(null);
  const selected = records && snapshot ? records.find(record => record.id === snapshot.id) ?? null : snapshot;
  useEffect(() => { if (snapshot && !selected) setSelected(null); }, [snapshot, selected]);
  return { selected, select: setSelected, clear: () => setSelected(null) };
}
