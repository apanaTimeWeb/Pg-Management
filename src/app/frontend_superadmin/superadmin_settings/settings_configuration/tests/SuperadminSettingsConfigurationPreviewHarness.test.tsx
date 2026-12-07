import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminSettingsConfigurationPreviewHarness } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/tests/harness/SuperadminSettingsConfigurationPreviewHarness';
describe('settings/settings_configuration source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminSettingsConfigurationPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Global Configuration" })).toBeTruthy();
  });
  it('renders the existing security view from its route parameter', () => {
    render(<SuperadminSettingsConfigurationPreviewHarness tab="security"/>);
    expect(screen.getByRole('heading', { name: "Security & Access Controls" })).toBeTruthy();
  });
});
