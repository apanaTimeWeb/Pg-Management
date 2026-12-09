import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_STAFF_DIRECTORY_ROUTES as routes } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';

/** Existing staff directory views; service-backed Team migration is a separate checkpoint. */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4"><nav aria-label="Staff views" className="flex flex-wrap gap-2 border-b border-border pb-3">{[[routes.all,'All Staff'],[routes.managers,'Managers'],[routes.cooks,'Cooks']].map(([href,label])=><Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}</nav>{children}</div>;
}
