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
});
