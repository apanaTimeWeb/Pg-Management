import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminUsersDirectoryPreviewHarness } from '@/app/frontend_superadmin/superadmin_users/users_directory/tests/harness/SuperadminUsersDirectoryPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_users/users_directory',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('users/users_directory source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminUsersDirectoryPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "User Management" })).toBeTruthy();
  });
  it('filters to the existing student fixtures', () => {
    route.query = 'tab=students';
    render(<SuperadminUsersDirectoryPreviewHarness/>);
    expect(screen.getByText('Neha Verma')).toBeTruthy();
    expect(screen.queryByText('Vikas Kumar')).toBeNull();
  });
});
