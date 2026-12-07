// RESPONSIBILITY: Superadmin role authentication, providers and shell composition.
'use client';
import { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { SuperadminLoginAuthenticationGuard } from '@/app/frontend_superadmin/superadmin_login/login_authentication/components/SuperadminLoginAuthenticationGuard';
import { clearSession } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';
import { useSuperadminLoginAuthenticationSession } from '@/app/frontend_superadmin/superadmin_login/login_authentication/hooks/useSuperadminLoginAuthenticationSession';
import { SuperadminI18nProvider } from '@/app/frontend_superadmin/SuperadminI18n';
import { SuperadminNavigationShell } from '@/app/frontend_superadmin/superadmin_navigation/components/SuperadminNavigationShell';
import { SuperadminProfileIdentityProvider } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
import type { SuperadminProfileIdentity } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
import { SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config';
import { LogoutModal } from '@/components/ui/LogoutModal';

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const { session } = useSuperadminLoginAuthenticationSession();
  const identity = useMemo<SuperadminProfileIdentity>(() => session?.role === 'superadmin' ? { name: session.name, email: session.email } : null, [session]);
  const [logoutOpen, setLogoutOpen] = useState(false);
  return <SuperadminLoginAuthenticationGuard dashboardHref={SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.screen}>
    <SuperadminI18nProvider>
      <SuperadminProfileIdentityProvider identity={identity}>
        <SuperadminNavigationShell adminName={identity?.name ?? ''} onLogout={() => setLogoutOpen(true)}>{children}</SuperadminNavigationShell>
      </SuperadminProfileIdentityProvider>
      <LogoutModal isOpen={logoutOpen} onClose={() => setLogoutOpen(false)} onConfirm={() => { clearSession(); queryClient.clear(); window.location.href = '/'; }} />
    </SuperadminI18nProvider>
  </SuperadminLoginAuthenticationGuard>;
}
