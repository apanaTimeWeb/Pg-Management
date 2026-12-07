import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminDashboardOverviewPreviewHarness } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/tests/harness/SuperadminDashboardOverviewPreviewHarness';
describe('dashboard/dashboard_overview source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminDashboardOverviewPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Platform Overview" })).toBeTruthy();
  });
  it('does not enable the unsupported Export Report action', () => {
    render(<SuperadminDashboardOverviewPreviewHarness/>);
    expect(screen.getByRole('button', { name: "Export Report" })).toHaveProperty('disabled', true);
  });
  it('accepts an explicitly empty KPI fixture without falling back to the default sample cards', () => {
    render(<SuperadminDashboardOverviewPreviewHarness mainWidgets={[]} subWidgets={[]} revenueWidgets={[]}/>);
    expect(screen.queryByText('Total PGs')).toBeNull();
    expect(screen.queryByText('Active Subs')).toBeNull();
    expect(screen.queryByText('Monthly Revenue')).toBeNull();
    expect(screen.getByRole('button', { name: 'Export Report' })).toHaveProperty('disabled', true);
  });
});
