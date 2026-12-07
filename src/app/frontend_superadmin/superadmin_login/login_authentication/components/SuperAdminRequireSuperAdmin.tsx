// RESPONSIBILITY: Client-side role visibility guard; server authorization is not established by this adapter.
'use client';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { getSession, clearSession } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminSession';
import { SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES } from '@/app/frontend_superadmin/superadmin_login/login_authentication/config/superadmin_login_authentication.url_config';
import { SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config';

export function SuperAdminRequireSuperAdmin({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [check, setCheck] = useState<{path: string; result: 'allowed' | 'password-change-required'} | null>(null);
  const isLogin = pathname === SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.root || pathname.startsWith(SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.root + '/');
  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== 'superadmin') {
      if (isLogin) setCheck({path: pathname, result: 'allowed'});
      else router.replace(SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.screen);
      return;
    }
    if (session.mustChangePassword === true) {
      setCheck({path: pathname, result: 'password-change-required'});
      return;
    }
    if (isLogin) router.replace(SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.screen);
    else setCheck({path: pathname, result: 'allowed'});
  }, [pathname, isLogin, router]);
  if (check?.path !== pathname) return <div role="status" className="flex min-h-screen items-center justify-center bg-page text-text-primary">Checking session…</div>;
  if (check.result === 'password-change-required') return <div className="flex min-h-screen items-center justify-center bg-page p-6 text-text-primary"><section className="max-w-md rounded-lg border border-border bg-card p-6"><h1 className="text-xl font-semibold">Password change required</h1><p className="my-4 text-text-secondary">Contact an authorized administrator. A verified password-change service is not connected.</p><button type="button" className="min-h-11 rounded-md border border-border px-4" onClick={() => {clearSession(); window.location.assign(SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.screen);}}>Return to sign in</button></section></div>;
  return <>{children}</>;
}
