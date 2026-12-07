import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminIntegrationsProvidersPreviewHarness } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/tests/harness/SuperadminIntegrationsProvidersPreviewHarness';
describe('integrations/integrations_providers source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminIntegrationsProvidersPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "API & Integrations" })).toBeTruthy();
  });
  it('renders the existing webhooks view from its route parameter', () => {
    render(<SuperadminIntegrationsProvidersPreviewHarness tab="webhooks"/>);
    expect(screen.getByRole('heading', { name: "Webhooks" })).toBeTruthy();
  });
  it('uses the default view for an unrecognized tab', () => {
    render(<SuperadminIntegrationsProvidersPreviewHarness tab="unknown"/>);
    expect(screen.getByRole('heading', { name: "Payment Gateways" })).toBeTruthy();
  });
});
