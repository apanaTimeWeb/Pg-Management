import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminFeatureFlagsControlsPreviewHarness } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/tests/harness/SuperadminFeatureFlagsControlsPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_feature_flags/feature_flags_controls',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('feature_flags/feature_flags_controls source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminFeatureFlagsControlsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "System Configuration" })).toBeTruthy();
  });
  it('renders the existing flags view from its route parameter', () => {
    route.query = "tab=flags";
    render(<SuperadminFeatureFlagsControlsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Global Feature Flags" })).toBeTruthy();
  });
});
