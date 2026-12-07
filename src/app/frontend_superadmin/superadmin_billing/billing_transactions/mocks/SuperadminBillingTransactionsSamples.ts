import type {SuperadminBillingTransactionsSample} from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/types/superadmin_billing_transactions.types';
// Original generic preview records. Not real transaction records or settlement reports.
export const SuperadminBillingTransactionsSamples:readonly SuperadminBillingTransactionsSample[]=[
  { id: 'SA-001', name: 'Premium Plan (Annual)', type: 'B2B', status: 'Active', metric: '₹14,999/yr', date: '02 Oct 2026' },
  { id: 'SA-002', name: 'Standard Plan (Monthly)', type: 'B2B', status: 'Active', metric: '₹1,499/mo', date: '05 Oct 2026' },
  { id: 'SA-003', name: 'Beta Gateway Config', type: 'System', status: 'Pending', metric: '--', date: '12 Oct 2026' },
];
