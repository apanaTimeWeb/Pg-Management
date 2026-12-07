import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminIntegrationsProvidersPreviewHarness } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/tests/harness/SuperadminIntegrationsProvidersPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_integrations/integrations_providers',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('integrations/integrations_providers source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminIntegrationsProvidersPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "API & Integrations" })).toBeTruthy();
  });
  it('renders the existing webhooks view from its route parameter', () => {
    route.query = "tab=webhooks";
    render(<SuperadminIntegrationsProvidersPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Webhooks" })).toBeTruthy();
  });
});
