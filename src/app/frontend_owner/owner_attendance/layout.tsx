import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_ATTENDANCE_RECORDS_ROUTES as routes } from '@/app/frontend_owner/owner_attendance/attendance_records/config/owner_attendance_records.url_config';

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="space-y-4"><nav aria-label="Attendance views" className="flex flex-wrap gap-2 border-b border-border pb-3">{[[routes.students,'Student Attendance'],[routes.staff,'Staff Attendance']].map(([href,label])=><Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-page focus-visible:outline-2 focus-visible:outline-border-focus">{label}</Link>)}</nav>{children}</div>;
}
