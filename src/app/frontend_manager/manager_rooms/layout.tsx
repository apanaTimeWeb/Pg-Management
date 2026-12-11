'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { MANAGER_ROOMS_MANAGEMENT_ROUTES } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_url_config';
import { MANAGER_ROOMS_MANAGEMENT_VIEWS } from '@/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_constants/ManagerRoomsManagementConstants';
function RoomsNavigation() {
  const current = useSearchParams().get('view') ?? 'rooms';
  return <nav aria-label="Rooms and beds sections" className="flex flex-wrap gap-2 border-b border-border bg-card px-4 py-2">{MANAGER_ROOMS_MANAGEMENT_VIEWS.map(({ value, label }) => <Link key={value} href={MANAGER_ROOMS_MANAGEMENT_ROUTES.page + '?view=' + value} aria-current={current === value ? 'page' : undefined} className={`min-h-11 rounded-md px-3 py-2 text-sm font-medium focus-visible:ring-2 ${current === value ? 'bg-primary-subtle text-text-primary' : 'text-text-secondary hover:bg-page'}`}>{label}</Link>)}</nav>;
}
export default function ManagerRoomsLayout({ children }: { children: ReactNode }) {
  return <><Suspense fallback={<div className="min-h-11 bg-card" />}><RoomsNavigation /></Suspense>{children}</>;
}
