'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { MANAGER_STUDENTS_DIRECTORY_ROUTES } from '@/app/frontend_manager/manager_students/students_directory/config/manager_students_directory.url_config';
import { MANAGER_STUDENTS_CHECK_IN_ROUTES } from '@/app/frontend_manager/manager_students/students_check_in/config/manager_students_check_in.url_config';
import { MANAGER_STUDENTS_ATTENDANCE_ROUTES } from '@/app/frontend_manager/manager_students/students_attendance/config/manager_students_attendance.url_config';
import { MANAGER_STUDENTS_LEAVES_ROUTES } from '@/app/frontend_manager/manager_students/students_leaves/config/manager_students_leaves.url_config';
import { MANAGER_STUDENTS_DOCUMENTS_ROUTES } from '@/app/frontend_manager/manager_students/students_documents/config/manager_students_documents.url_config';
const tabs = [
  { label: 'Student Directory', href: MANAGER_STUDENTS_DIRECTORY_ROUTES.page },
  { label: 'Check-in / Check-out', href: MANAGER_STUDENTS_CHECK_IN_ROUTES.page },
  { label: 'Attendance', href: MANAGER_STUDENTS_ATTENDANCE_ROUTES.page },
  { label: 'Leave / Outing', href: MANAGER_STUDENTS_LEAVES_ROUTES.page },
  { label: 'Documents', href: MANAGER_STUDENTS_DOCUMENTS_ROUTES.page },
] as const;
export default function ManagerStudentsLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <><nav aria-label="Student management sections" className="flex flex-wrap gap-2 border-b border-border bg-card px-4 py-2">
  {tabs.map(({ label, href }) => { const active = pathname === href || pathname.startsWith(href + '/'); return <Link key={href} href={href} aria-current={active ? 'page' : undefined} className={`min-h-11 rounded-md px-3 py-2 text-sm font-medium focus-visible:ring-2 ${active ? 'bg-primary-subtle text-primary' : 'text-secondary hover:bg-page'}`}>{label}</Link>; })}
  </nav>{children}</>;
}
