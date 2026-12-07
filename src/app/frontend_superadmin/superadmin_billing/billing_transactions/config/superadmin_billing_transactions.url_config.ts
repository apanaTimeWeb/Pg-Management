// RESPONSIBILITY: Verified superadmin_billing navigation contract; no invented API routes.
export const SUPERADMIN_BILLING_TRANSACTIONS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_billing",
  "screen": "/frontend_superadmin/superadmin_billing/billing_transactions",
  "transactions": "/frontend_superadmin/superadmin_billing?tab=transactions",
  "settlements": "/frontend_superadmin/superadmin_billing?tab=settlements",
  "gateways": "/frontend_superadmin/superadmin_billing?tab=gateways"
} as const;
export const SUPERADMIN_BILLING_NAV_ROUTES = SUPERADMIN_BILLING_TRANSACTIONS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_BILLING_TRANSACTIONS_API = {} as const;

// Existing local views and compatibility selectors; extracted workflows remain separate route owners.
export const SUPERADMIN_BILLING_TRANSACTIONS_LOCAL_TABS = ["transactions","subscriptions","failed","outstanding","reports","settlements","gateways"] as const;
export const SUPERADMIN_BILLING_TRANSACTIONS_SOURCE_TABS = [...SUPERADMIN_BILLING_TRANSACTIONS_LOCAL_TABS, ...["invoices","refunds"]] as const;
