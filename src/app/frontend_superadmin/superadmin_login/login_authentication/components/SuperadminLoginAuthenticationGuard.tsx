// RESPONSIBILITY: Client-side role visibility guard; server authorization is not established by this adapter.
'use client';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { clearSession, isSuperadminLoginDemonstrationEnabled } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';
import { useSuperadminLoginAuthenticationSession } from '@/app/frontend_superadmin/superadmin_login/login_authentication/hooks/useSuperadminLoginAuthenticationSession';
import { SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES } from '@/app/frontend_superadmin/superadmin_login/login_authentication/config/superadmin_login_authentication.url_config';

export function SuperadminLoginAuthenticationGuard({ children, dashboardHref }: { children: ReactNode; dashboardHref: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [signOutError, setSignOutError] = useState(false);
  const { ready, session } = useSuperadminLoginAuthenticationSession();
  const isLogin = pathname === SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.root || pathname.startsWith(SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.root + '/');
  const isSuperadmin = session?.role === 'superadmin';
  const passwordChangeRequired = isSuperadmin && session?.mustChangePassword === true;
  const demonstrationEnabled = isSuperadminLoginDemonstrationEnabled();
  const redirectTo = !demonstrationEnabled || !ready || passwordChangeRequired ? null
    : !isSuperadmin && !isLogin ? SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.screen
    : isSuperadmin && isLogin ? dashboardHref : null;

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  // Production may not mount a privileged workspace from an unverified browser identity.
  if (!demonstrationEnabled) return <div className="flex min-h-screen items-center justify-center bg-page p-6 text-text-primary"><section className="w-full max-w-md rounded-lg border border-border bg-card p-6"><h1 className="text-xl font-semibold">Superadmin access unavailable</h1><p role="status" className="my-4 text-text-secondary">Production sign-in is unavailable until a verified authentication service is connected. Local demonstration credentials cannot grant access.</p><a href="/" className="inline-flex min-h-[44px] items-center rounded-md border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Return to home</a></section></div>;

  // Never retain a previous allowed-route decision after a session change.
  if (!ready || redirectTo) return <div role="status" className="flex min-h-screen items-center justify-center bg-page text-text-primary">Checking session…</div>;
  if (passwordChangeRequired) return <div className="flex min-h-screen items-center justify-center bg-page p-6 text-text-primary"><section className="max-w-md rounded-lg border border-border bg-card p-6"><h1 className="text-xl font-semibold">Password change required</h1><p className="my-4 text-text-secondary">Contact an authorized administrator. A verified password-change service is not connected.</p><button type="button" className="min-h-[44px] rounded-md border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" onClick={() => { try { clearSession(); window.location.assign(SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.screen); } catch { setSignOutError(true); } }}>Return to sign in</button>{signOutError && <p role="alert" className="mt-3 text-sm text-danger">Local sign-out could not be completed. Retry sign-out. Do not leave this device unattended while the local session remains active.</p>}</section></div>;
  return <>{children}</>;
}
