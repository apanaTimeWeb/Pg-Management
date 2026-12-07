import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminPlansSubscriptionsPreviewHarness } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/tests/harness/SuperadminPlansSubscriptionsPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_plans/plans_subscriptions',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('plans/plans_subscriptions source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminPlansSubscriptionsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Subscription & Plans" })).toBeTruthy();
  });
  it('renders the existing subscriptions view from its route parameter', () => {
    route.query = "tab=subscriptions";
    render(<SuperadminPlansSubscriptionsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Active Subscriptions" })).toBeTruthy();
  });
});
