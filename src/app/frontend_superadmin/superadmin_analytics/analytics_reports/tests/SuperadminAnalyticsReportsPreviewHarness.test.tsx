import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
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
});
