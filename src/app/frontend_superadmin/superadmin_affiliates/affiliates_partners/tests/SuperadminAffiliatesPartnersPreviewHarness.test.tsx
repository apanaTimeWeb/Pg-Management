import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminAffiliatesPartnersPreviewHarness } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/tests/harness/SuperadminAffiliatesPartnersPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_affiliates/affiliates_partners',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('affiliates/affiliates_partners source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminAffiliatesPartnersPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Affiliates Program" })).toBeTruthy();
  });
  it('renders the existing payouts view from its route parameter', () => {
    route.query = "tab=payouts";
    render(<SuperadminAffiliatesPartnersPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Commission Payouts" })).toBeTruthy();
  });
});
