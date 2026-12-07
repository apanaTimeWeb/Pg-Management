'use client';
import { useEffect, useState } from 'react';
import type { SuperadminBillingRefundsRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/types/superadmin_billing_refunds.types';
export function useSuperadminBillingRefundsSelection(records?: readonly SuperadminBillingRefundsRecord[]) {
  const [snapshot, setSelected] = useState<SuperadminBillingRefundsRecord | null>(null);
  const selected = records && snapshot ? records.find(record => record.id === snapshot.id) ?? null : snapshot;
  useEffect(() => { if (snapshot && !selected) setSelected(null); }, [snapshot, selected]);
  return { selected, select: setSelected, clear: () => setSelected(null) };
}
