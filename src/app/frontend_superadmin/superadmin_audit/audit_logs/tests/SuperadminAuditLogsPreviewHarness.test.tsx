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
  it('filters only the existing audit fixture by actor, action or property', () => {
    render(<SuperadminAuditLogsPreviewHarness/>);
    const search = screen.getByRole('searchbox',{name:'Search sample audit logs'});
    fireEvent.change(search,{target:{value:'  SUNSHINE  '}});
    expect(screen.getByText('Deleted Tenant')).toBeTruthy();
    expect(screen.queryByText('Changed Plan')).toBeNull();
    fireEvent.change(search,{target:{value:'missing audit fixture'}});
    expect(screen.getByText('No matching sample audit logs.')).toBeTruthy();
    fireEvent.change(search,{target:{value:''}});
    expect(screen.getByText('Changed Plan')).toBeTruthy();
  });
});

it('preserves the audit search draft when switching between extracted panels', () => {
  render(<SuperadminAuditLogsMain/>);
  fireEvent.change(screen.getByRole('searchbox',{name:'Search sample audit logs'}),{target:{value:'Sunshine'}});
  fireEvent.click(screen.getByRole('button',{name:'Login Activity'}));
  expect(screen.getByRole('table',{name:'Sample login activity'})).toBeTruthy();
  expect(screen.getByRole('region',{name:'Login activity table scroll area'}).getAttribute('tabindex')).toBe('0');
  fireEvent.click(screen.getByRole('button',{name:'Active Sessions'}));
  expect(screen.getByRole('heading',{name:/Active User Sessions/})).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'Security Alerts'}));
  expect(screen.getByRole('heading',{name:/Security Alerts/})).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'Audit Logs'}));
  expect(screen.getByRole('searchbox',{name:'Search sample audit logs'})).toHaveProperty('value','Sunshine');
  expect(screen.getByText('Deleted Tenant')).toBeTruthy();
  expect(screen.queryByText('Changed Plan')).toBeNull();
});
