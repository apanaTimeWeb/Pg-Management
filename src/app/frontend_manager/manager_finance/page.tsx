import { redirect } from 'next/navigation';
import { MANAGER_FINANCE_FEES_ROUTES } from '@/app/frontend_manager/manager_finance/finance_fees/config/manager_finance_fees.url_config';
import { MANAGER_FINANCE_EXPENSES_ROUTES } from '@/app/frontend_manager/manager_finance/finance_expenses/config/manager_finance_expenses.url_config';
export default async function ManagerFinancePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) { if (Array.isArray(value)) value.forEach(item => query.append(key, item)); else if (value !== undefined) query.set(key, value); }
  const expenses = query.get('view') === 'expenses';
  if (expenses) query.delete('view');
  redirect((expenses ? MANAGER_FINANCE_EXPENSES_ROUTES.page : MANAGER_FINANCE_FEES_ROUTES.page) + (query.size ? '?' + query.toString() : ''));
}
