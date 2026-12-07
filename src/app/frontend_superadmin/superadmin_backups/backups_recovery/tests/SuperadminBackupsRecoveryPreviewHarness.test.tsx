import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminBackupsRecoveryPreviewHarness } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/tests/harness/SuperadminBackupsRecoveryPreviewHarness';
const route = vi.hoisted(() => ({ query: '', id: '2', push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(route.query),
  useParams: () => ({ id: route.id }),
  useRouter: () => ({ push: route.push, replace: route.push, prefetch: async () => undefined }),
  usePathname: () => '/frontend_superadmin/superadmin_backups/backups_recovery',
}));
beforeEach(() => { route.query = ''; route.id = '2'; route.push.mockClear(); });
describe('backups/backups_recovery source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminBackupsRecoveryPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "System Backups & Recovery" })).toBeTruthy();
  });
  it('renders the existing files view from its route parameter', () => {
    route.query = "tab=files";
    render(<SuperadminBackupsRecoveryPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "File System Backup" })).toBeTruthy();
  });
});
