/** Canonical frontend paths; no verified external billing endpoint in this relocation scope. */
const page = '/frontend_owner/owner_billing/billing_rent';
export const OWNER_BILLING_RENT_ROUTES = { page, rent: page, dues: page + '?view=dues' } as const;
