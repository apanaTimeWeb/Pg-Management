import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminPropertiesPortfolioPreviewHarness } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/tests/harness/SuperadminPropertiesPortfolioPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_properties/properties_portfolio',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('properties/properties_portfolio source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminPropertiesPortfolioPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "PG / Organization Management" })).toBeTruthy();
  });
  it('filters to the existing pending property fixture', () => {
    route.query = 'tab=pending';
    render(<SuperadminPropertiesPortfolioPreviewHarness/>);
    expect(screen.getByText('Green Valley PG')).toBeTruthy();
    expect(screen.queryByText('Sunshine Boys PG')).toBeNull();
  });
});
