import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminDataGovernanceRecordsPreviewHarness } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/tests/harness/SuperadminDataGovernanceRecordsPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_data_governance/data_governance_records',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('data_governance/data_governance_records source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminDataGovernanceRecordsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Data Management Center" })).toBeTruthy();
  });
  it('renders the existing export view from its route parameter', () => {
    route.query = "tab=export";
    render(<SuperadminDataGovernanceRecordsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Export Data" })).toBeTruthy();
  });
});
