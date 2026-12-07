import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminUsersDirectoryPreviewHarness } from '@/app/frontend_superadmin/superadmin_users/users_directory/tests/harness/SuperadminUsersDirectoryPreviewHarness';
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
});
