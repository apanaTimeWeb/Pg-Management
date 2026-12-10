import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_MAINTENANCE_ROUTES } from '@/app/frontend_owner/owner_maintenance/owner_maintenance_url_config';
import { OWNER_MAINTENANCE_CONTRACTS_ROUTES } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_url_config';
import { OWNER_MAINTENANCE_PREVENTIVE_ROUTES } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_url_config';
import { OWNER_COMPLAINTS_TICKETS_ROUTES } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_url_config';

const views = [
  [OWNER_MAINTENANCE_ROUTES.management, 'Maintenance Management'],
  [OWNER_MAINTENANCE_CONTRACTS_ROUTES.page, 'AMC Contracts'],
  [OWNER_MAINTENANCE_PREVENTIVE_ROUTES.schedule, 'Preventive Schedule'],
  [OWNER_MAINTENANCE_PREVENTIVE_ROUTES.sample, 'Sample Tasks'],
  [OWNER_COMPLAINTS_TICKETS_ROUTES.log, 'Complaint Log'],
] as const;

/** Pure domain navigation shell; autonomous leaf pages own business rendering. */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4">
    <nav aria-label="Maintenance views" className="flex flex-wrap gap-2 border-b border-border pb-3">
      {views.map(([href, label]) => <Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}
    </nav>
    {children}
  </div>;
}
