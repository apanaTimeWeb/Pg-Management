import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminInfrastructureHealthPreviewHarness } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/tests/harness/SuperadminInfrastructureHealthPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_infrastructure/infrastructure_health',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('infrastructure/infrastructure_health source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminInfrastructureHealthPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "System Management" })).toBeTruthy();
  });
  it('renders the existing logs view from its route parameter', () => {
    route.query = "tab=logs";
    render(<SuperadminInfrastructureHealthPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Error Logs" })).toBeTruthy();
  });
});
