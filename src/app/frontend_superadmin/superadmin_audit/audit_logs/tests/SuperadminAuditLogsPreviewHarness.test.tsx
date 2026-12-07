import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminAuditLogsPreviewHarness } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/tests/harness/SuperadminAuditLogsPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_audit/audit_logs',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('audit/audit_logs source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminAuditLogsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Audit & Security" })).toBeTruthy();
  });
  it('renders the existing loginActivity view from its route parameter', () => {
    route.query = "tab=loginActivity";
    render(<SuperadminAuditLogsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Login Activity" })).toBeTruthy();
  });
});
