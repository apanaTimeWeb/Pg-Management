import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminOwnersDirectoryPreviewHarness } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/tests/harness/SuperadminOwnersDirectoryPreviewHarness';
describe('owners/owners_directory source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminOwnersDirectoryPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Admin / Owner Management" })).toBeTruthy();
  });
  it('renders the existing pending view from its route parameter', () => {
    render(<SuperadminOwnersDirectoryPreviewHarness tab="pending"/>);
    expect(screen.getByRole('heading', { name: "Pending Onboarding Requests" })).toBeTruthy();
  });
});
