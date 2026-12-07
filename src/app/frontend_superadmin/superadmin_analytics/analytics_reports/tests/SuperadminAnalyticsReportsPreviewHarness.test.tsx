import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminAnalyticsReportsPreviewHarness } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/tests/harness/SuperadminAnalyticsReportsPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_analytics/analytics_reports',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('analytics/analytics_reports source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminAnalyticsReportsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Reports & Analytics" })).toBeTruthy();
  });
  it('renders the existing users view from its route parameter', () => {
    route.query = "tab=users";
    render(<SuperadminAnalyticsReportsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "User Analytics" })).toBeTruthy();
  });
});
