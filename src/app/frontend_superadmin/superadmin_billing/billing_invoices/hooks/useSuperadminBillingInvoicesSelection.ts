'use client';
import { useState } from 'react';
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/SuperadminBillingInvoices.types';
export function useSuperadminBillingInvoicesSelection() {
  const [selected, setSelected] = useState<SuperadminBillingInvoicesRecord | null>(null);
  return { selected, select: setSelected, clear: () => setSelected(null) };
}
