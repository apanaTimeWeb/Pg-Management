import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_CHECKIN_CHECKOUT_RECORDS_ROUTES as routes } from '@/app/frontend_owner/owner_checkin_checkout/checkin_checkout_records/config/owner_checkin_checkout_records.url_config';
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4"><nav aria-label="Check-in and check-out" className="flex flex-wrap gap-2 border-b border-border pb-3">{[[routes.page,'Records'],[routes.checkin,'Check-in'],[routes.checkout,'Check-out'],[routes.history,'History'],[routes.transfers,'Transfers']].map(([href,label])=><Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}</nav>{children}</div>;
}
