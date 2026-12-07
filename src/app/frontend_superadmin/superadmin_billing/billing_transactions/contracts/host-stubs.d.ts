// Source-backed presentation port; not a server/API or authentication declaration.
import type { SuperadminBillingTransactionsNavigation } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/contracts/SuperadminBillingTransactionsNavigation';
export interface SuperadminBillingTransactionsHostInput {
  tab?: string;
  navigation: SuperadminBillingTransactionsNavigation;
  onNavigate: (href: string) => void;
}
