/** Canonical frontend paths only; no unverified API endpoint. */
const page = '/frontend_owner/owner_checkin_checkout/checkin_checkout_records';
export const OWNER_CHECKIN_CHECKOUT_RECORDS_ROUTES = { page, checkin: page + '?view=checkin', checkout: page + '?view=checkout', history: page + '?view=history', transfers: page + '?view=transfers' } as const;
