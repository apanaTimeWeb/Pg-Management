'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { MANAGER_ENQUIRIES_URL } from '@/app/frontend_manager/manager_admissions/admissions_enquiries/config/manager_admissions_enquiries.url_config';
import { MANAGER_ADMISSIONS_APPLICATIONS_URL } from '@/app/frontend_manager/manager_admissions/admissions_applications/config/manager_admissions_applications.url_config';

const tabs = [{ label: 'Enquiries', href: MANAGER_ENQUIRIES_URL }, { label: 'Applications', href: MANAGER_ADMISSIONS_APPLICATIONS_URL }] as const;

export default function ManagerAdmissionsLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <><nav aria-label="Admissions sections" className="flex flex-wrap gap-2 border-b border-border bg-card px-4 py-2">
    {tabs.map(tab => <Link key={tab.href} href={tab.href} aria-current={pathname === tab.href ? 'page' : undefined} className={`rounded-md px-3 py-2 text-sm font-medium focus-visible:ring-2 ${pathname === tab.href ? 'bg-primary-subtle text-primary' : 'text-secondary hover:bg-page'}`}>{tab.label}</Link>)}
  </nav>{children}</>;
}
