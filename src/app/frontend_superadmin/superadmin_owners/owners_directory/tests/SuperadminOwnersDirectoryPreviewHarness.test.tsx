import { SuperadminOwnersDirectoryMain } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminOwnersDirectoryMain tab="all" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"Add New Admin"}));
    expect(onViewChange).toHaveBeenCalledWith("create");
    rerender(<SuperadminOwnersDirectoryMain tab="create" onViewChange={onViewChange}/>);
  });
});
