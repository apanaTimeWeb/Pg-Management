// RESPONSIBILITY: Role-shell composition; no domain business components or stores.
'use client';
import { Suspense, useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES } from '@/app/frontend_superadmin/superadmin_login/login_authentication/config/superadmin_login_authentication.url_config';
import { SuperadminNavigationHeader } from '@/app/frontend_superadmin/superadmin_navigation/components/SuperadminNavigationHeader';
import { SuperadminNavigationSidebar } from '@/app/frontend_superadmin/superadmin_navigation/components/SuperadminNavigationSidebar';
import { SuperadminNavigationMobileDrawer } from '@/app/frontend_superadmin/superadmin_navigation/components/SuperadminNavigationMobileDrawer';

export function SuperadminNavigationShell({ children, adminName, onLogout }: { children: ReactNode; adminName: string; onLogout: () => void }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const openMobile = useCallback(() => setMobileOpen(true), []);
  if (pathname === SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.root || pathname.startsWith(SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.root + '/')) return <>{children}</>;
  return <div className="flex min-h-screen bg-page text-text-primary">
    <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-sidebar md:flex ${collapsed ? 'w-16' : 'w-60'}`}>
      <button type="button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} onClick={() => setCollapsed(value => !value)} className="min-h-[44px] border-b border-border text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{collapsed ? '»' : 'Collapse'}</button>
      {!collapsed && <div className="min-h-0 flex-1"><Suspense fallback={<div role="status" className="p-4">Loading navigation…</div>}><SuperadminNavigationSidebar /></Suspense></div>}
    </aside>
    <Suspense fallback={null}><SuperadminNavigationMobileDrawer open={mobileOpen} onClose={closeMobile} /></Suspense>
    <div className="flex min-w-0 flex-1 flex-col">
      <SuperadminNavigationHeader adminName={adminName} onLogout={() => { closeMobile(); onLogout(); }} onOpenNavigation={openMobile} />
      <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
    </div>
  </div>;
}
