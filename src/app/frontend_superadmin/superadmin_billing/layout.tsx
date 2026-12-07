import Link from 'next/link';
import type { ReactNode } from 'react';
import { SUPERADMIN_BILLING_TRANSACTIONS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config';
import { SUPERADMIN_BILLING_INVOICES_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/config/superadmin_billing_invoices.url_config';
import { SUPERADMIN_BILLING_REFUNDS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/config/superadmin_billing_refunds.url_config';
export default function SuperadminBillingLayout({children}:{children:ReactNode}) {return <section className="space-y-4"><nav aria-label="Billing capabilities" className="flex flex-wrap gap-2 border-b border-border pb-2">{[{label:'Transactions',href:SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.screen},{label:'Invoices',href:SUPERADMIN_BILLING_INVOICES_ROUTES.root},{label:'Refunds',href:SUPERADMIN_BILLING_REFUNDS_ROUTES.root}].map(item=><Link key={item.href} href={item.href} className="flex min-h-11 items-center rounded-md px-3 hover:bg-overlay">{item.label}</Link>)}</nav>{children}</section>}
