import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminLoginAuthenticationPreviewHarness } from '@/app/frontend_superadmin/superadmin_login/login_authentication/tests/harness/SuperadminLoginAuthenticationPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_login/login_authentication',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
// Explicit test-only host stubs. Sign-in is not exercised against browser credentials.
vi.mock('@/app/frontend_superadmin/superadmin_login/login_authentication/api/superadmin_login_authentication.api', () => ({ authApi: { login: () => { throw new Error('Authentication unavailable in preview'); } } }));
vi.mock('@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession', () => ({ setSession: vi.fn() }));
vi.mock('@/components/ui/ThemeToggle', () => ({ ThemeToggle: () => null }));
describe('login/login_authentication source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminLoginAuthenticationPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Platform Admin" })).toBeTruthy();
  });
  it('exposes only a demonstration sign-in with a labeled email field', () => {
    render(<SuperadminLoginAuthenticationPreviewHarness/>);
    expect(screen.getByLabelText('Admin Email')).toHaveProperty('value', '');
    expect(screen.getByText(/Local demonstration sign-in/)).toBeTruthy();
  });
});
