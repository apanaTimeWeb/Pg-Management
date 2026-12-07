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
  it('provides a native disclosure for unavailable account actions and resets a departed owner detail', () => {
    const {rerender} = render(<SuperadminOwnersDirectoryPreviewHarness tab="all"/>);
    const actions = screen.getByLabelText('Unavailable account actions for Rahul Sharma');
    expect(actions.tagName).toBe('SUMMARY');
    expect(actions.closest('details')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'View profile for Rahul Sharma'}));
    expect(screen.getByRole('heading',{name:'Admin Profile'})).toBeTruthy();
    rerender(<SuperadminOwnersDirectoryPreviewHarness tab="pending"/>);
    expect(screen.getByRole('heading',{name:'Pending Onboarding Requests'})).toBeTruthy();
    rerender(<SuperadminOwnersDirectoryPreviewHarness tab="all"/>);
    expect(screen.queryByRole('heading',{name:'Admin Profile'})).toBeNull();
    expect(screen.getByRole('button',{name:'View profile for Rahul Sharma'})).toBeTruthy();
  });
  it('redacts list contact information while retaining the selected sample detail',()=>{
    render(<SuperadminOwnersDirectoryPreviewHarness tab="all"/>);
    expect(screen.getByText('•••• 3210 • ••••@sunshine.com')).toBeTruthy();
    expect(screen.queryByText(/rahul@sunshine\.com/)).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'View profile for Rahul Sharma'}));
    expect(screen.getByText('rahul@sunshine.com')).toBeTruthy();
    expect(screen.getByText('+91 9876543210')).toBeTruthy();
  });
  it('redacts contact fields in pending request cards',()=>{
    render(<SuperadminOwnersDirectoryPreviewHarness tab="pending"/>);
    expect(screen.getByText('•••• 7776')).toBeTruthy();
    expect(screen.getByText('••••@greenvalley.com')).toBeTruthy();
    expect(screen.queryByText('priya@greenvalley.com')).toBeNull();
    expect(screen.queryByText('+91 9998887776')).toBeNull();
  });
});
