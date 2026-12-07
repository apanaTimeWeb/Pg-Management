// Actual display-fixture contract; no financial API or authorization assertion.
import type { SuperadminBillingRefundsRecord } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/types/superadmin_billing_refunds.types';
export interface SuperadminBillingRefundsPreviewInput {
  records?: readonly SuperadminBillingRefundsRecord[];
}
