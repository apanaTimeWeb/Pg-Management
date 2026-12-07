import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminMarketingLeadsPreviewHarness } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/tests/harness/SuperadminMarketingLeadsPreviewHarness';
describe('marketing/marketing_leads source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminMarketingLeadsPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Marketing & Leads" })).toBeTruthy();
  });
  it('renders the existing seo view from its route parameter', () => {
    render(<SuperadminMarketingLeadsPreviewHarness tab="seo"/>);
    expect(screen.getByRole('heading', { name: "SEO Config" })).toBeTruthy();
  });
  it('uses the default view for an unrecognized tab', () => {
    render(<SuperadminMarketingLeadsPreviewHarness tab="unknown"/>);
    expect(screen.getByRole('heading', { name: "Prospective Leads" })).toBeTruthy();
  });
});
