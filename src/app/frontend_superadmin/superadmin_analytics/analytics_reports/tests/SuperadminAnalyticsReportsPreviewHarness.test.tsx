import { SuperadminAnalyticsReportsMain } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminAnalyticsReportsPreviewHarness } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/tests/harness/SuperadminAnalyticsReportsPreviewHarness';
describe('analytics/analytics_reports source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminAnalyticsReportsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Reports & Analytics" })).toBeTruthy();
  });
  it('renders the existing users view from its route parameter', () => {
    render(<SuperadminAnalyticsReportsPreviewHarness tab="users"/>);
    expect(screen.getByRole('heading', { name: "User Analytics" })).toBeTruthy();
  });
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminAnalyticsReportsMain tab="pg" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"User Reports"}));
    expect(onViewChange).toHaveBeenCalledWith("users");
    expect(screen.queryByRole('heading',{name:"User Analytics"})).toBeNull();
    rerender(<SuperadminAnalyticsReportsMain tab="users" onViewChange={onViewChange}/>);
    expect(screen.getByRole('heading',{name:"User Analytics"})).toBeTruthy();
  });
  it('labels each sample selector and does not pretend to support custom reporting dates', () => {
    render(<SuperadminAnalyticsReportsPreviewHarness/>);
    const period = screen.getByRole('combobox',{name:'Preview report period'});
    fireEvent.change(period,{target:{value:'This Year'}});
    expect(period).toHaveProperty('value','This Year');
    expect(screen.getByRole('combobox',{name:'Preview property status'})).toBeTruthy();
    expect(screen.getByRole('combobox',{name:'Preview subscription plan'})).toBeTruthy();
    expect(screen.getByRole('option',{name:'Custom Date (unavailable)'})).toHaveProperty('disabled',true);
    expect(screen.getByText(/sample analytics do not change/)).toBeTruthy();
  });
});
