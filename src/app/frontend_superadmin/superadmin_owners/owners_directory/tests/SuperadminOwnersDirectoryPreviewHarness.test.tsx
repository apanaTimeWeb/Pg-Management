import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminOwnersDirectoryPreviewHarness } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/tests/harness/SuperadminOwnersDirectoryPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_owners/owners_directory',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('owners/owners_directory source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminOwnersDirectoryPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Admin / Owner Management" })).toBeTruthy();
  });
  it('renders the existing pending view from its route parameter', () => {
    route.query = "tab=pending";
    render(<SuperadminOwnersDirectoryPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Pending Onboarding Requests" })).toBeTruthy();
  });
});
