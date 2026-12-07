// RESPONSIBILITY: Superadmin role authentication, providers and shell composition.
'use client';
import { useMemo, useState } from 'react';
import { SuperadminSessionQueryBoundary } from '@/app/frontend_superadmin/SuperadminSessionQueryBoundary';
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
  // Use opaque identity/role and required-password-change state, not names or email, as the cache lifetime key.
  const scope = session?.role === 'superadmin' ? JSON.stringify([session.id, session.role, session.mustChangePassword === true]) : 'signed-out';
  return <SuperadminLoginAuthenticationGuard dashboardHref={SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.screen}>
    {identity ? <SuperadminSessionQueryBoundary scope={scope}>
      <SuperadminRoleContent identity={identity} onLogout={() => { clearSession(); queryClient.clear(); window.location.href = '/'; }}>{children}</SuperadminRoleContent>
    </SuperadminSessionQueryBoundary> : <SuperadminI18nProvider>{children}</SuperadminI18nProvider>}
  </SuperadminLoginAuthenticationGuard>;
}

function SuperadminRoleContent({ children, identity, onLogout }: { children: ReactNode; identity: SuperadminProfileIdentity; onLogout: () => void }) {
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutError, setLogoutError] = useState(false);
  const queryClient = useQueryClient();
  return <SuperadminI18nProvider>
      <SuperadminProfileIdentityProvider identity={identity}>
        <SuperadminNavigationShell adminName={identity?.name ?? ''} onLogout={() => { setLogoutError(false); setLogoutOpen(true); }}>{children}</SuperadminNavigationShell>
      </SuperadminProfileIdentityProvider>
      <LogoutModal isOpen={logoutOpen} onClose={() => setLogoutOpen(false)} message={logoutError ? 'Local sign-out could not be completed. Retry sign-out. Do not leave this device unattended while the local session remains active.' : 'Are you sure you want to log out of your account? You will need to login again to access your dashboard.'} onConfirm={() => { queryClient.clear(); try { onLogout(); } catch { setLogoutError(true); } }} />
    </SuperadminI18nProvider>;
}
