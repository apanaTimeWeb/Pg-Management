import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminPlansSubscriptionsPreviewHarness } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/tests/harness/SuperadminPlansSubscriptionsPreviewHarness';
describe('plans/plans_subscriptions source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminPlansSubscriptionsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Subscription & Plans" })).toBeTruthy();
  });
  it('renders the existing subscriptions view from its route parameter', () => {
    render(<SuperadminPlansSubscriptionsPreviewHarness tab="subscriptions"/>);
    expect(screen.getByRole('heading', { name: "Active Subscriptions" })).toBeTruthy();
  });
  it('renders the existing default view for an unknown tab', () => {
    render(<SuperadminPlansSubscriptionsPreviewHarness tab="unsupported"/>);
    expect(screen.getByRole('heading', { name: 'Active Plans' })).toBeTruthy();
  });
  it('shows an explicit unavailable state for feature access instead of a blank preview', () => {
    render(<SuperadminPlansSubscriptionsPreviewHarness tab="features"/>);
    expect(screen.getByRole('heading', { name: 'Feature Access Control' })).toBeTruthy();
    expect(screen.getByText(/No verified feature-entitlement service/)).toBeTruthy();
  });
});
