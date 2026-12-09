import type { ReactNode } from 'react';
import { OWNER_ACCOUNTING_TAX_ROUTES as taxRoutes } from '@/app/frontend_owner/owner_accounting/accounting_tax/config/owner_accounting_tax.url_config';
import Link from 'next/link';
import { OWNER_ACCOUNTING_TRANSACTIONS_ROUTES as routes } from '@/app/frontend_owner/owner_accounting/accounting_transactions/config/owner_accounting_transactions.url_config';

/** Navigation for relocated accounting transaction and tax views. */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4"><nav aria-label="Accounting views" className="flex flex-wrap gap-2 border-b border-border pb-3">{[[routes.income,'Income'],[routes.expenses,'Expenses'],[routes.reports,'Financial Reports'],[taxRoutes.page,'Tax & Compliance']].map(([href,label])=><Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}</nav>{children}</div>;
}
