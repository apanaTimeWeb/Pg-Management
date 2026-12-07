import { SuperadminPlansSubscriptionsMain } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminPlansSubscriptionsMain tab="features" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"Open pricing plans"}));
    expect(onViewChange).toHaveBeenCalledWith("plans");
    expect(screen.queryByRole('heading',{name:"Active Plans"})).toBeNull();
    rerender(<SuperadminPlansSubscriptionsMain tab="plans" onViewChange={onViewChange}/>);
    expect(screen.getByRole('heading',{name:"Active Plans"})).toBeTruthy();
  });
  it('preserves disabled pricing and subscription actions after extraction', () => {
    const { rerender } = render(<SuperadminPlansSubscriptionsPreviewHarness tab="plans"/>);
    expect(screen.getAllByRole('button',{name:'Edit'}).every(button => button.hasAttribute('disabled'))).toBe(true);
    rerender(<SuperadminPlansSubscriptionsPreviewHarness tab="subscriptions"/>);
    expect(screen.getByRole('combobox',{name:'Manage Sunshine Boys PG (unavailable)'})).toHaveProperty('disabled',true);
  });
});
