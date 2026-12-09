import { useState } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { OwnerStaffDirectoryCreateCredentials } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryCreateCredentials';
import { OwnerStaffDirectoryCreateSuccess } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryCreateSuccess';

afterEach(cleanup);

function CredentialFixture() {
  const [formData, setFormData] = useState({ email: '', password: '', unrelated: 'retained' });
  return <OwnerStaffDirectoryCreateCredentials formData={formData} setFormData={setFormData} />;
}

describe('Owner Staff credential visibility and handoff', () => {
  it('masks password by default and reveals only through a non-submit toggle', () => {
    render(<CredentialFixture />);
    const input = screen.getByLabelText('Temporary Password *');
    expect(input.getAttribute('type')).toBe('password');
    expect(input.getAttribute('autocomplete')).toBe('new-password');
    const reveal = screen.getByRole('button', { name: 'Show temporary password' });
    expect(reveal.getAttribute('type')).toBe('button');
    fireEvent.change(input, { target: { value: 'fixture-only-password' } });
    fireEvent.click(reveal);
    expect(input.getAttribute('type')).toBe('text');
    expect((input as HTMLInputElement).value).toBe('fixture-only-password');
    fireEvent.click(screen.getByRole('button', { name: 'Hide temporary password' }));
    expect(input.getAttribute('type')).toBe('password');
  });

  it('success does not initially render the temporary secret and permits explicit reveal/hide', () => {
    render(<OwnerStaffDirectoryCreateSuccess successData={{ email: 'fixture@example.test', password: 'fixture-only-password', loginUrl: '/test/login' }} />);
    expect(screen.queryByText('fixture-only-password')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Show temporary password' }));
    expect(screen.getByText('fixture-only-password')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Hide temporary password' }));
    expect(screen.queryByText('fixture-only-password')).toBeNull();
  });

  it('offers no credential-copy action and retains return navigation', () => {
    render(<OwnerStaffDirectoryCreateSuccess successData={{ email: 'fixture@example.test', password: 'fixture-only-password', loginUrl: '/test/login' }} />);
    expect(screen.getByRole('heading', { name: 'Demo Team Member Created!' })).toBeTruthy();
    expect(screen.getByText('Legacy login path (unverified)')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /copy/i })).toBeNull();
    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Back to Team Directory' }).getAttribute('href')).toBe('/frontend_owner/owner_staff/staff_directory?view=team');
  });
});

describe('Credential field errors', () => {
  it('associates errors with the labelled inputs while retaining password masking', () => {
    render(<OwnerStaffDirectoryCreateCredentials formData={{ email: '', password: '' }} setFormData={() => {}} fieldErrors={{ email: 'Invalid email', password: 'Invalid password' }} />);
    const email = screen.getByLabelText('Login Email *');
    const password = screen.getByLabelText('Temporary Password *');
    expect(email.getAttribute('aria-invalid')).toBe('true');
    expect(email.getAttribute('aria-describedby')).toBe('staff-create-email-error');
    expect(password.getAttribute('aria-invalid')).toBe('true');
    expect(password.getAttribute('aria-describedby')).toBe('staff-create-password-error');
    expect(password.getAttribute('type')).toBe('password');
    expect(screen.getByText('Invalid password')).toBeTruthy();
  });
});
