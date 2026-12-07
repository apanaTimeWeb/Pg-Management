// RESPONSIBILITY: Superadmin role authentication, providers and shell composition.
'use client';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { SuperAdminRequireSuperAdmin } from '@/app/frontend_superadmin/SuperAdmin_components/SuperAdminRequireSuperAdmin';
import { getSession, clearSession } from '@/app/frontend_superadmin/superadmin_lib/superadmin_auth/SuperadminSession';
import { SuperadminI18nProvider } from '@/app/frontend_superadmin/SuperadminI18n';
import { SuperadminNavigationShell } from '@/app/frontend_superadmin/superadmin_navigation/components/SuperadminNavigationShell';
import { LogoutModal } from '@/components/ui/LogoutModal';

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  const [adminName, setAdminName] = useState('');
  const [logoutOpen, setLogoutOpen] = useState(false);
  useEffect(() => { const session = getSession(); if (session) setAdminName(session.name); }, []);
  return <SuperAdminRequireSuperAdmin>
    <SuperadminI18nProvider>
      <SuperadminNavigationShell adminName={adminName} onLogout={() => setLogoutOpen(true)}>{children}</SuperadminNavigationShell>
      <LogoutModal isOpen={logoutOpen} onClose={() => setLogoutOpen(false)} onConfirm={() => { clearSession(); window.location.href = '/'; }} />
    </SuperadminI18nProvider>
  </SuperAdminRequireSuperAdmin>;
}
