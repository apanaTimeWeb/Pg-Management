import { redirect } from 'next/navigation';
import { OWNER_ACCOUNTING_TRANSACTIONS_ROUTES as routes } from '@/app/frontend_owner/owner_accounting/accounting_transactions/config/owner_accounting_transactions.url_config';

export default function Page() { redirect(routes.income); }
