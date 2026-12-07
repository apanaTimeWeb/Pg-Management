import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminOwnersDetailPreviewHarness } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/tests/harness/SuperadminOwnersDetailPreviewHarness';
describe('owners/owners_detail source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminOwnersDetailPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Sharma Homes" })).toBeTruthy();
  });
  it('fails closed for an unmatched owner identity', () => {
    render(<SuperadminOwnersDetailPreviewHarness id="unmatched-owner"/>);
    expect(screen.getByRole('heading', { name: 'Owner not found' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Sharma Homes' })).toBeNull();
  });
});
