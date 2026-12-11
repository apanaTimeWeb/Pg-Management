'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { MANAGER_DASHBOARD_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/config/manager_dashboard_overview.url_config';
import { MANAGER_DASHBOARD_REPORTS_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/config/manager_dashboard_reports.url_config';
import { MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/config/manager_dashboard_activity_history.url_config';

const tabs = [
  { label: 'Overview', href: MANAGER_DASHBOARD_URL },
  { label: 'Reports', href: MANAGER_DASHBOARD_REPORTS_URL },
  { label: 'Activity History', href: MANAGER_DASHBOARD_ACTIVITY_HISTORY_URL },
] as const;

export default function ManagerDashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <nav aria-label="Dashboard sections" className="flex flex-wrap gap-2 border-b border-border bg-card px-4 py-2">
        {tabs.map(({ label, href }) => (
          <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}
            className={`rounded-md px-3 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:ring-focus-ring ${pathname === href ? 'bg-primary-subtle text-primary-text' : 'text-text-secondary hover:bg-surface-hover'}`}>
            {label}
          </Link>
        ))}
      </nav>
      {children}
    </>
  );
}
