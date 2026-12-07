import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminProfileAccountPreviewHarness } from '@/app/frontend_superadmin/superadmin_profile/profile_account/tests/harness/SuperadminProfileAccountPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_profile/profile_account',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('profile/profile_account source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminProfileAccountPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Demo administrator" })).toBeTruthy();
  });
  it('reads only the injected presentation identity and cannot save', () => {
    render(<SuperadminProfileAccountPreviewHarness/>);
    expect(screen.getByLabelText('Email Address')).toHaveProperty('value', 'demo@example.test');
    expect(screen.getByRole('button', { name: 'Save Changes' })).toHaveProperty('disabled', true);
  });
});
