import { SuperadminFeatureFlagsControlsMain } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsControlsMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminFeatureFlagsControlsPreviewHarness } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/tests/harness/SuperadminFeatureFlagsControlsPreviewHarness';
describe('feature_flags/feature_flags_controls source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminFeatureFlagsControlsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "System Configuration" })).toBeTruthy();
  });
  it('renders the existing flags view from its route parameter', () => {
    render(<SuperadminFeatureFlagsControlsPreviewHarness tab="flags"/>);
    expect(screen.getByRole('heading', { name: "Global Feature Flags" })).toBeTruthy();
  });
  it('updates only the local preview count when a switch changes', () => {
    render(<SuperadminFeatureFlagsControlsPreviewHarness tab="flags"/>);
    expect(screen.getByText(/2 preview flags enabled/)).toBeTruthy();
    fireEvent.click(screen.getByRole('switch',{name:'WhatsApp (preview)'}));
    expect(screen.getByText(/3 preview flags enabled/)).toBeTruthy();
    expect(screen.getByText(/No feature entitlement or platform configuration is changed/)).toBeTruthy();
  });
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminFeatureFlagsControlsMain tab="system" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"Feature Flags"}));
    expect(onViewChange).toHaveBeenCalledWith("flags");
    expect(screen.queryByRole('heading',{name:"Global Feature Flags"})).toBeNull();
    rerender(<SuperadminFeatureFlagsControlsMain tab="flags" onViewChange={onViewChange}/>);
    expect(screen.getByRole('heading',{name:"Global Feature Flags"})).toBeTruthy();
  });
  it('retains local switch state when navigating between preview panels', () => {
    render(<SuperadminFeatureFlagsControlsPreviewHarness tab="flags" />);
    fireEvent.click(screen.getByRole('switch', {name:'WhatsApp (preview)'}));
    fireEvent.click(screen.getByRole('button', {name:'System Version'}));
    expect(screen.getByRole('heading', {name:'System & Versioning'})).toBeTruthy();
    expect(screen.getByRole('button', {name:'Check for Updates'})).toHaveProperty('disabled', true);
    fireEvent.click(screen.getByRole('button', {name:'Feature Flags'}));
    expect(screen.getByRole('switch', {name:'WhatsApp (preview)'})).toHaveProperty('checked', true);
  });
});
