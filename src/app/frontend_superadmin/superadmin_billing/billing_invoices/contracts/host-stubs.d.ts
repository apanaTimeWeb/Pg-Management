// Actual display-fixture contract; no financial API or authorization assertion.
import type { SuperadminBillingInvoicesRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/types/SuperadminBillingInvoices.types';
export interface SuperadminBillingInvoicesPreviewInput {
  records?: readonly SuperadminBillingInvoicesRecord[];
}
