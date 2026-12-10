import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_COMPLAINTS_TICKETS_ROUTES as routes } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_url_config';

const views = [
  [routes.oversight, 'Complaint Oversight'],
  [routes.complaints, 'Complaints'],
  [routes.assignments, 'Assignments'],
  [routes.history, 'History'],
  [routes.log, 'Complaint Log'],
] as const;

/** Pure domain shell; all business views belong to complaints_tickets. */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4">
    <nav aria-label="Complaint views" className="flex flex-wrap gap-2 border-b border-border pb-3">
      {views.map(([href, label]) => <Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}
    </nav>
    {children}
  </div>;
}
