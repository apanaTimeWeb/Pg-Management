'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { MANAGER_FINANCE_FEES_ROUTES } from '@/app/frontend_manager/manager_finance/finance_fees/config/manager_finance_fees.url_config';
import { MANAGER_FINANCE_EXPENSES_ROUTES } from '@/app/frontend_manager/manager_finance/finance_expenses/config/manager_finance_expenses.url_config';
const tabs = [{ label: 'Fees & Dues', href: MANAGER_FINANCE_FEES_ROUTES.page }, { label: 'Expenses', href: MANAGER_FINANCE_EXPENSES_ROUTES.page }] as const;
export default function ManagerFinanceLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <><nav aria-label="Finance sections" className="flex flex-wrap gap-2 border-b border-border bg-card px-4 py-2">{tabs.map(({label,href}) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} className={`min-h-11 rounded-md px-3 py-2 text-sm font-medium focus-visible:ring-2 ${pathname === href ? 'bg-primary-subtle text-text-primary' : 'text-text-secondary hover:bg-page'}`}>{label}</Link>)}</nav>{children}</>;
}
