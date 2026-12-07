import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminSettingsConfigurationPreviewHarness } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/tests/harness/SuperadminSettingsConfigurationPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_settings/settings_configuration',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('settings/settings_configuration source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminSettingsConfigurationPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Global Configuration" })).toBeTruthy();
  });
  it('renders the existing security view from its route parameter', () => {
    route.query = "tab=security";
    render(<SuperadminSettingsConfigurationPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Security & Access Controls" })).toBeTruthy();
  });
});
