import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminAuditLogsPreviewHarness } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/tests/harness/SuperadminAuditLogsPreviewHarness';
describe('audit/audit_logs source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminAuditLogsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Audit & Security" })).toBeTruthy();
  });
  it('renders the existing loginActivity view from its route parameter', () => {
    render(<SuperadminAuditLogsPreviewHarness tab="loginActivity"/>);
    expect(screen.getByRole('heading', { name: "Login Activity" })).toBeTruthy();
  });
});
