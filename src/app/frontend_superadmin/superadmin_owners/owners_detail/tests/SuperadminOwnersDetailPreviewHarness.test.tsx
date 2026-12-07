import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminOwnersDetailPreviewHarness } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/tests/harness/SuperadminOwnersDetailPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_owners/owners_detail',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('owners/owners_detail source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminOwnersDetailPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Sharma Homes" })).toBeTruthy();
  });
  it('fails closed for an unmatched owner identity', () => {
    route.id = 'unmatched-owner';
    render(<SuperadminOwnersDetailPreviewHarness/>);
    expect(screen.getByRole('heading', { name: 'Owner not found' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Sharma Homes' })).toBeNull();
  });
});
