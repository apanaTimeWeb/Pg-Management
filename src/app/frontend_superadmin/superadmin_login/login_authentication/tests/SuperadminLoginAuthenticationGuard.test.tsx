import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { SuperadminLoginAuthenticationGuard } from '@/app/frontend_superadmin/superadmin_login/login_authentication/components/SuperadminLoginAuthenticationGuard';
import { clearSession, setSession } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';
import { SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES } from '@/app/frontend_superadmin/superadmin_login/login_authentication/config/superadmin_login_authentication.url_config';

const { replace, router } = vi.hoisted(() => {
  const replace = vi.fn();
  return { replace, router: { replace } };
});
vi.mock('next/navigation', () => ({
  usePathname: () => '/frontend_superadmin/superadmin_dashboard/dashboard_overview',
  useRouter: () => router,
}));
const demo = { id:'demo', role:'superadmin' as const, name:'Demo', email:'demo@example.test' };

afterEach(() => { clearSession(); replace.mockClear(); });

describe('local demonstration visibility guard', () => {
  it('hides the workspace when the session is removed without a route change', () => {
    setSession(demo);
    render(<SuperadminLoginAuthenticationGuard dashboardHref="/frontend_superadmin/superadmin_dashboard/dashboard_overview"><p>Protected preview</p></SuperadminLoginAuthenticationGuard>);
    expect(screen.getByText('Protected preview')).toBeTruthy();
    act(() => clearSession());
    expect(screen.queryByText('Protected preview')).toBeNull();
    expect(replace).toHaveBeenCalledWith(SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.screen);
  });
  it('hides the workspace on a forced-password-change identity update', () => {
    setSession(demo);
    render(<SuperadminLoginAuthenticationGuard dashboardHref="/frontend_superadmin/superadmin_dashboard/dashboard_overview"><p>Protected preview</p></SuperadminLoginAuthenticationGuard>);
    act(() => setSession({ ...demo, mustChangePassword:true }));
    expect(screen.queryByText('Protected preview')).toBeNull();
    expect(screen.getByText('Password change required')).toBeTruthy();
  });
});
