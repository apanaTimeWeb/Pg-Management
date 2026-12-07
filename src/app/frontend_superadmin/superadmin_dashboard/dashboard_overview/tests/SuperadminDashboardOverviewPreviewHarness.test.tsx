import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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
    expect(screen.getByText('No platform metrics available.')).toBeTruthy();
    expect(screen.getByText('No subscription metrics available.')).toBeTruthy();
    expect(screen.getByText('No financial metrics available.')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Export Report' })).toHaveProperty('disabled', true);
  });
  it('labels the reporting period as a preview-only selection without pretending to refresh metrics', () => {
    render(<SuperadminDashboardOverviewPreviewHarness/>);
    fireEvent.change(screen.getByLabelText('Preview reporting period'), {target:{value:'This Week'}});
    expect(screen.getByLabelText('Preview reporting period')).toHaveProperty('value','This Week');
    expect(screen.getByText(/sample metrics do not change/)).toBeTruthy();
    expect(screen.getByText('Total PGs')).toBeTruthy();
  });
  it('switches between the existing populated display and an explicit empty scenario', () => {
    render(<SuperadminDashboardOverviewPreviewHarness/>);
    expect(screen.getByText("Total PGs")).toBeTruthy();
    const selector = screen.getByRole('combobox',{name:'Preview scenario'});
    fireEvent.change(selector,{target:{value:'EMPTY_DATA'}});
    expect(screen.getByText("No platform metrics available.")).toBeTruthy();
    expect(screen.queryByText("Total PGs")).toBeNull();
    fireEvent.change(selector,{target:{value:'ACTIVE_RECORDS'}});
    expect(screen.getByText("Total PGs")).toBeTruthy();
  });
  it('retains independent dashboard overview sections after extraction', () => {
    render(<SuperadminDashboardOverviewPreviewHarness/>);
    for (const title of ['Subscription Overview','Financial Overview','Action Alerts','System Health Status']) expect(screen.getByRole('heading',{name:new RegExp(title)})).toBeTruthy();
    expect(screen.getByRole('button',{name:'Export Report'})).toHaveProperty('disabled',true);
  });
});
