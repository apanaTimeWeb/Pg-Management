import { SuperadminAuditLogsMain } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditLogsMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminAuditLogsMain tab="auditLogs" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"Login Activity"}));
    expect(onViewChange).toHaveBeenCalledWith("loginActivity");
    expect(screen.queryByRole('heading',{name:"Login Activity"})).toBeNull();
    rerender(<SuperadminAuditLogsMain tab="loginActivity" onViewChange={onViewChange}/>);
    expect(screen.getByRole('heading',{name:"Login Activity"})).toBeTruthy();
  });
});
