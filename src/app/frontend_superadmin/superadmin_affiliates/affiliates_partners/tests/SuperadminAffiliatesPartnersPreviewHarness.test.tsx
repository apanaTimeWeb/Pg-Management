import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminAffiliatesPartnersPreviewHarness } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/tests/harness/SuperadminAffiliatesPartnersPreviewHarness';
describe('affiliates/affiliates_partners source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminAffiliatesPartnersPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Affiliates Program" })).toBeTruthy();
  });
  it('renders the existing payouts view from its route parameter', () => {
    render(<SuperadminAffiliatesPartnersPreviewHarness tab="payouts"/>);
    expect(screen.getByRole('heading', { name: "Commission Payouts" })).toBeTruthy();
  });
  it('uses the default view for an unrecognized tab', () => {
    render(<SuperadminAffiliatesPartnersPreviewHarness tab="unknown"/>);
    expect(screen.getByRole('heading', { name: 'Active Partners' })).toBeTruthy();
  });
});
