import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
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
});
