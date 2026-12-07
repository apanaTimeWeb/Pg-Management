import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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

it('allows a local profile draft to be reset without pretending to save it',()=>{
 render(<SuperadminProfileAccountPreviewHarness/>);
 fireEvent.change(screen.getByLabelText('Full Name'),{target:{value:'Unsaved local name'}});
 const dirty=new Event('beforeunload',{cancelable:true});window.dispatchEvent(dirty);expect(dirty.defaultPrevented).toBe(true);
 fireEvent.click(screen.getByRole('button',{name:'Reset draft'}));
 expect(screen.getByLabelText('Full Name')).toHaveProperty('value','Demo administrator');
 expect(screen.getByRole('button',{name:'Save Changes'})).toHaveProperty('disabled',true);
});

it('guards local profile view changes while a personal draft is dirty',()=>{
 render(<SuperadminProfileAccountPreviewHarness/>);
 fireEvent.change(screen.getByLabelText('Full Name'),{target:{value:'Draft name'}});
 fireEvent.click(screen.getByRole('button',{name:'Security & 2FA'}));
 expect(screen.getByText('Discard unsaved profile changes before switching views?')).toBeTruthy();
 fireEvent.click(screen.getByRole('button',{name:'Keep editing'}));
 expect(screen.getByLabelText('Full Name')).toHaveProperty('value','Draft name');
 fireEvent.click(screen.getByRole('button',{name:'Security & 2FA'}));
 fireEvent.click(screen.getByRole('button',{name:'Discard changes'}));
 expect(screen.getByRole('button',{name:'Security & 2FA'})).toHaveProperty('ariaPressed','true');
});
it('protects edited notification preferences before a local view switch',()=>{
 render(<SuperadminProfileAccountPreviewHarness tab="notifications"/>);
 fireEvent.click(screen.getByRole('checkbox',{name:'Security Alerts: Email'}));
 fireEvent.click(screen.getByRole('button',{name:'Personal Info'}));
 expect(screen.getByText('Discard unsaved profile changes before switching views?')).toBeTruthy();
 fireEvent.click(screen.getByRole('button',{name:'Discard changes'}));
 expect(screen.getByLabelText('Full Name')).toBeTruthy();
});

it('uses masked documentation-range examples for session address displays',()=>{
 render(<SuperadminProfileAccountPreviewHarness tab="sessions"/>);
 expect(screen.getAllByText(/192\.0\.x\.x/).length).toBeGreaterThan(0);
 expect(screen.queryByText(/112\.196\.25\.10/)).toBeNull();
});
