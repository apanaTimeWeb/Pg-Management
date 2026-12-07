// Local fixture scenarios only; NOT HTTP/MSW responses or a backend contract.
// Do not register handlers until authoritative endpoint/envelope/permission contracts exist.
export const SUPERADMIN_BILLING_INVOICES_PREVIEW_SCENARIOS = {
  ACTIVE_RECORDS: 'ACTIVE_RECORDS',
  EMPTY_DATA: 'EMPTY_DATA',
} as const;

export type SuperadminBillingInvoicesPreviewScenario = keyof typeof SUPERADMIN_BILLING_INVOICES_PREVIEW_SCENARIOS;

/** Normalize the existing preview selector, not a network error or permission state. */
export function resolvePreviewScenario(value: string): SuperadminBillingInvoicesPreviewScenario {
  return value === SUPERADMIN_BILLING_INVOICES_PREVIEW_SCENARIOS.EMPTY_DATA ? SUPERADMIN_BILLING_INVOICES_PREVIEW_SCENARIOS.EMPTY_DATA : SUPERADMIN_BILLING_INVOICES_PREVIEW_SCENARIOS.ACTIVE_RECORDS;
}
