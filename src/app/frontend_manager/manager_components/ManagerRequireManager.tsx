// @ts-nocheck
// RESPONSIBILITY: Renders the ManagerRequireManager component.
'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

import { MANAGER_AUTH_LOGIN_ROUTES } from '@/app/frontend_manager/manager_auth/auth_login/config/manager_auth_login.url_config';
import { getSession } from '@/app/frontend_manager/manager_lib/manager_auth/ManagerSession';
export function ManagerRequireManager({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const session = getSession();
    const isLoginPage = pathname?.includes(MANAGER_AUTH_LOGIN_ROUTES.legacy);
    if (!session || session.role !== 'manager') {
      if (!isLoginPage) {
        router.replace(MANAGER_AUTH_LOGIN_ROUTES.legacy);
      } else {
        setAuthorized(true);
      }
      return;
    }
    if (isLoginPage) {
      router.replace(session.mustChangePassword ? MANAGER_AUTH_LOGIN_ROUTES.firstLogin : MANAGER_AUTH_LOGIN_ROUTES.dashboard);
      return;
    }
    if (session.mustChangePassword && !pathname?.includes(MANAGER_AUTH_LOGIN_ROUTES.firstLogin)) {
      router.replace(MANAGER_AUTH_LOGIN_ROUTES.firstLogin);
      return;
    }
    setAuthorized(true);
  }, [router, pathname]);
  if (!authorized) return <div className="min-h-screen flex items-center justify-center bg-page text-primary">Loading Manager Portal...</div>;
  return <>{children}</>;
}