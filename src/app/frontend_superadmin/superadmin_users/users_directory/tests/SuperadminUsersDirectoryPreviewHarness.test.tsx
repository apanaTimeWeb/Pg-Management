import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminUsersDirectoryFixture } from '@/app/frontend_superadmin/superadmin_users/users_directory/mocks/SuperadminUsersDirectoryFixture';
import { SuperadminUsersDirectoryPreviewHarness } from '@/app/frontend_superadmin/superadmin_users/users_directory/tests/harness/SuperadminUsersDirectoryPreviewHarness';
import { maskSuperadminUsersDirectoryPhone } from '@/app/frontend_superadmin/superadmin_users/users_directory/utils/superadmin_users_directory_contact.utils';
describe('users/users_directory source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminUsersDirectoryPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "User Management" })).toBeTruthy();
  });
  it('filters to the existing student fixtures', () => {
    render(<SuperadminUsersDirectoryPreviewHarness tab="students"/>);
    expect(screen.getByText('Neha Verma')).toBeTruthy();
    expect(screen.queryByText('Vikas Kumar')).toBeNull();
  });
  it('uses explicitly empty supplied records without sample fallback', () => {
    render(<SuperadminUsersDirectoryPreviewHarness records={[]}/>);
    expect(screen.getByText('No matching sample users.')).toBeTruthy();
    expect(screen.queryByText('Neha Verma')).toBeNull();
  });
  it('reconciles selected user data with supplied updates and route changes', () => {
    const first = {...SuperadminUsersDirectoryFixture[0],name:'Initial sample'};
    const {rerender} = render(<SuperadminUsersDirectoryPreviewHarness tab="students" records={[first]}/>);
    fireEvent.click(screen.getByRole('button',{name:'View profile for Initial sample'}));
    expect(screen.getByRole('heading',{name:'Initial sample'})).toBeTruthy();
    const updated = {...first,name:'Updated sample'};
    rerender(<SuperadminUsersDirectoryPreviewHarness tab="students" records={[updated]}/>);
    expect(screen.getByRole('heading',{name:'Updated sample'})).toBeTruthy();
    rerender(<SuperadminUsersDirectoryPreviewHarness tab="managers" records={[updated]}/>);
    expect(screen.queryByRole('heading',{name:'User Profile'})).toBeNull();
    expect(screen.getByText('No matching sample users.')).toBeTruthy();
    rerender(<SuperadminUsersDirectoryPreviewHarness tab="students" records={[updated]}/>);
    fireEvent.click(screen.getByRole('button',{name:'View profile for Updated sample'}));
    rerender(<SuperadminUsersDirectoryPreviewHarness tab="students" records={[]}/>);
    expect(screen.queryByRole('heading',{name:'User Profile'})).toBeNull();
    expect(screen.getByText('No matching sample users.')).toBeTruthy();
  });
  it('switches between the existing populated display and an explicit empty scenario', () => {
    render(<SuperadminUsersDirectoryPreviewHarness/>);
    expect(screen.getByText("Neha Verma")).toBeTruthy();
    const selector = screen.getByRole('combobox',{name:'Preview scenario'});
    fireEvent.change(selector,{target:{value:'EMPTY_DATA'}});
    expect(screen.getByText("No matching sample users.")).toBeTruthy();
    expect(screen.queryByText("Neha Verma")).toBeNull();
    fireEvent.change(selector,{target:{value:'ACTIVE_RECORDS'}});
    expect(screen.getByText("Neha Verma")).toBeTruthy();
  });
  it('redacts list phone numbers while retaining the selected sample detail',()=>{
    render(<SuperadminUsersDirectoryPreviewHarness tab="students"/>);
    expect(screen.getByText('USR-8901 • •••• 3210')).toBeTruthy();
    expect(screen.queryByText(/9876543210/)).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'View profile for Neha Verma'}));
    expect(screen.getByText('+91 9876543210')).toBeTruthy();
  });
  it('redacts malformed and short phone input without returning it raw',()=>{
    expect(maskSuperadminUsersDirectoryPhone('1234')).toBe('••••');
    expect(maskSuperadminUsersDirectoryPhone('abc')).toBe('••••');
    expect(maskSuperadminUsersDirectoryPhone('')).toBe('—');
  });
});
