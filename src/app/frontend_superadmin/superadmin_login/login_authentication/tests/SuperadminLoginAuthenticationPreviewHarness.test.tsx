import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminLoginAuthenticationPreviewHarness } from '@/app/frontend_superadmin/superadmin_login/login_authentication/tests/harness/SuperadminLoginAuthenticationPreviewHarness';
describe('login/login_authentication source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminLoginAuthenticationPreviewHarness onNavigate={vi.fn()}/>);
    expect(screen.getByRole('heading', { name: "Platform Admin" })).toBeTruthy();
  });
  it('exposes only a demonstration sign-in with a labeled email field', () => {
    render(<SuperadminLoginAuthenticationPreviewHarness onNavigate={vi.fn()}/>);
    expect(screen.getByLabelText('Admin Email')).toHaveProperty('value', '');
    expect(screen.getByText(/Local demonstration sign-in/)).toBeTruthy();
  });
  it('fails closed when preview sign-in is attempted', () => {
    const onNavigate = vi.fn();
    render(<SuperadminLoginAuthenticationPreviewHarness onNavigate={onNavigate}/>);
    fireEvent.change(screen.getByLabelText('Admin Email'), { target: { value: 'demo@example.test' } });
    fireEvent.change(screen.getByLabelText('Admin Password'), { target: { value: 'preview-only' } });
    fireEvent.click(screen.getByRole('button', { name: 'Access Console' }));
    expect(screen.getByText('Sign-in failed. Verify your demonstration credentials.')).toBeTruthy();
    expect(onNavigate).not.toHaveBeenCalled();
  });
});
