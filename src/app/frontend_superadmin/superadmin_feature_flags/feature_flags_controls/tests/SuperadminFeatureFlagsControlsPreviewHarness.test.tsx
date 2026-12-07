import { describe, expect, it } from 'vitest';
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
});
