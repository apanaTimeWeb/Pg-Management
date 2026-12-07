import { SuperadminBackupsRecoveryMain } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminBackupsRecoveryPreviewHarness } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/tests/harness/SuperadminBackupsRecoveryPreviewHarness';
describe('backups/backups_recovery source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminBackupsRecoveryPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "System Backups & Recovery" })).toBeTruthy();
  });
  it('renders the existing files view from its route parameter', () => {
    render(<SuperadminBackupsRecoveryPreviewHarness tab="files"/>);
    expect(screen.getByRole('heading', { name: "File System Backup" })).toBeTruthy();
  });
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminBackupsRecoveryMain tab="database" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"File Backup"}));
    expect(onViewChange).toHaveBeenCalledWith("files");
    expect(screen.queryByRole('heading',{name:"File System Backup"})).toBeNull();
    rerender(<SuperadminBackupsRecoveryMain tab="files" onViewChange={onViewChange}/>);
    expect(screen.getByRole('heading',{name:"File System Backup"})).toBeTruthy();
  });
});
