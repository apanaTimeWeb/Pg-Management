/** Canonical frontend routes; no verified external accounting endpoint in this structural scope. */
const page = '/frontend_owner/owner_accounting/accounting_transactions';
export const OWNER_ACCOUNTING_TRANSACTIONS_ROUTES = { page, income: page, expenses: page + '?view=expenses', reports: page + '?view=reports' } as const;
