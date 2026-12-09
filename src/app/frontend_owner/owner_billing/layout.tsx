import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_BILLING_RENT_ROUTES as routes } from '@/app/frontend_owner/owner_billing/billing_rent/config/owner_billing_rent.url_config';

/** Navigation for the six relocated legacy billing views. */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4"><nav aria-label="Billing views" className="flex flex-wrap gap-2 border-b border-border pb-3">{[[routes.rent,'Rent'],[routes.dues,'Dues'],[routes.payments,'Payments'],[routes.receipts,'Receipts'],[routes.fines,'Fines'],[routes.refunds,'Refunds']].map(([href,label])=><Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}</nav>{children}</div>;
}
