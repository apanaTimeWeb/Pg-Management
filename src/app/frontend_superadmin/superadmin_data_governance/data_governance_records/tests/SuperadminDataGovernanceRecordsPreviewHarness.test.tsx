import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminDataGovernanceRecordsPreviewHarness } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/tests/harness/SuperadminDataGovernanceRecordsPreviewHarness';
describe('data_governance/data_governance_records source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminDataGovernanceRecordsPreviewHarness onNavigate={vi.fn()}/>);
    expect(screen.getByRole('heading', { name: "Data Management Center" })).toBeTruthy();
  });
  it('renders the existing export view from its route parameter', () => {
    render(<SuperadminDataGovernanceRecordsPreviewHarness tab="export" onNavigate={vi.fn()}/>);
    expect(screen.getByRole('heading', { name: "Export Data" })).toBeTruthy();
  });
  it('requests duplicate-review navigation without a business mutation', () => {
    const onNavigate = vi.fn();
    render(<SuperadminDataGovernanceRecordsPreviewHarness onNavigate={onNavigate}/>);
    fireEvent.click(screen.getByRole('button', { name: /duplicate/i }));
    expect(onNavigate).toHaveBeenCalledWith('/frontend_superadmin/superadmin_data_governance/data_governance_duplicates');
  });
  it('does not offer a live file uploader or allow imports', () => {
    render(<SuperadminDataGovernanceRecordsPreviewHarness onNavigate={vi.fn()}/>);
    expect(screen.getByText('File selection and upload unavailable')).toBeTruthy();
    expect(screen.getByRole('button',{name:'Start Import Process'})).toHaveProperty('disabled',true);
  });
  it('exposes labelled export format choices but not a live export', () => {
    render(<SuperadminDataGovernanceRecordsPreviewHarness tab="export" onNavigate={vi.fn()}/>);
    expect(screen.getByRole('combobox',{name:'Format for User Data'})).toBeTruthy();
    expect(screen.getByRole('button',{name:'Export User Data'})).toHaveProperty('disabled',true);
  });
  it('delegates local view navigation to its host while leaving extracted navigation independent', () => {
    const onViewChange = vi.fn();
    const onNavigate = vi.fn();
    const { rerender } = render(<SuperadminDataGovernanceRecordsPreviewHarness tab="import" onNavigate={onNavigate} onViewChange={onViewChange}/>);
    const viewButton = screen.getByRole('button',{name:"Export Data"});
    fireEvent.click(viewButton);
    expect(onViewChange).toHaveBeenCalledWith("export");
    expect(onNavigate).not.toHaveBeenCalled();
    expect(viewButton.getAttribute('aria-pressed')).toBe('false');
    rerender(<SuperadminDataGovernanceRecordsPreviewHarness tab="export" onNavigate={onNavigate} onViewChange={onViewChange}/>);
    expect(screen.getByRole('button',{name:"Export Data"}).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading',{name:'Export Data'})).toBeTruthy();
  });
  it('delegates the duplicates compatibility link through the injected navigation port', () => {
    const onNavigate = vi.fn();
    render(<SuperadminDataGovernanceRecordsPreviewHarness tab="duplicates" onNavigate={onNavigate}/>);
    const link = screen.getByRole('link',{name:"Open Duplicate Management"});
    expect(link.getAttribute('href')).toBe("/frontend_superadmin/superadmin_data_governance/data_governance_duplicates");
    fireEvent.click(link);
    expect(onNavigate).toHaveBeenCalledWith("/frontend_superadmin/superadmin_data_governance/data_governance_duplicates");
  });
});
