'use client';
import { useState } from 'react';
import type { SuperadminBillingRefundsRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/types/SuperadminBillingRefunds.types';
export function useSuperadminBillingRefundsSelection() {
  const [selected, setSelected] = useState<SuperadminBillingRefundsRecord | null>(null);
  return { selected, select: setSelected, clear: () => setSelected(null) };
}
