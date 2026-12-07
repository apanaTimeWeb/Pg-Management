import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminMarketingLeadsPreviewHarness } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/tests/harness/SuperadminMarketingLeadsPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_marketing/marketing_leads',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('marketing/marketing_leads source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminMarketingLeadsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Marketing & Leads" })).toBeTruthy();
  });
  it('renders the existing seo view from its route parameter', () => {
    route.query = "tab=seo";
    render(<SuperadminMarketingLeadsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "SEO Config" })).toBeTruthy();
  });
});
