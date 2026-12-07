import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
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
});
