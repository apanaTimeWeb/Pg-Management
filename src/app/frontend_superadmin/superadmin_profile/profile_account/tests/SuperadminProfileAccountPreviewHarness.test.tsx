import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminProfileAccountPreviewHarness } from '@/app/frontend_superadmin/superadmin_profile/profile_account/tests/harness/SuperadminProfileAccountPreviewHarness';
describe('profile/profile_account source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminProfileAccountPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Demo administrator" })).toBeTruthy();
  });
  it('reads only the injected presentation identity and cannot save', () => {
    render(<SuperadminProfileAccountPreviewHarness/>);
    expect(screen.getByLabelText('Email Address')).toHaveProperty('value', 'demo@example.test');
    expect(screen.getByRole('button', { name: 'Save Changes' })).toHaveProperty('disabled', true);
  });
  it('renders the security view from an explicit route input', () => {
    render(<SuperadminProfileAccountPreviewHarness tab="security"/>);
    expect(screen.getByRole('button', { name: 'Security & 2FA' })).toHaveProperty('ariaPressed', 'true');
  });
  it('does not collect credentials through the unavailable password workflow', () => {
    render(<SuperadminProfileAccountPreviewHarness tab="security"/>);
    expect(screen.getByLabelText('Current Password')).toHaveProperty('disabled',true);
    expect(screen.getByLabelText('New Password')).toHaveProperty('disabled',true);
    expect(screen.getByRole('button',{name:'Update Password'})).toHaveProperty('disabled',true);
  });
  it('distinguishes fixture login history from actual account sessions', () => {
    render(<SuperadminProfileAccountPreviewHarness tab="sessions"/>);
    expect(screen.getByText(/not your actual devices or sign-ins/)).toBeTruthy();
    expect(screen.getByRole('button',{name:'Logout All Other Devices'})).toHaveProperty('disabled',true);
  });
});
