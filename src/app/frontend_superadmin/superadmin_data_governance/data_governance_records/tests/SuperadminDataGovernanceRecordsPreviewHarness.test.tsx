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
});
