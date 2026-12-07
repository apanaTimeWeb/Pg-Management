import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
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
  it('reports invalid local input without navigation', async () => {
    const onNavigate = vi.fn();
    render(<SuperadminLoginAuthenticationPreviewHarness onNavigate={onNavigate}/>);
    fireEvent.click(screen.getByRole('button', { name: 'Access Console' }));
    await waitFor(() => expect(screen.getByText('Enter a valid email address.')).toBeTruthy());
    expect(onNavigate).not.toHaveBeenCalled();
  });
  it('fails closed when preview sign-in is attempted', async () => {
    const onNavigate = vi.fn();
    render(<SuperadminLoginAuthenticationPreviewHarness onNavigate={onNavigate}/>);
    fireEvent.change(screen.getByLabelText('Admin Email'), { target: { value: 'demo@example.test' } });
    fireEvent.change(screen.getByLabelText('Admin Password'), { target: { value: 'preview-only' } });
    fireEvent.click(screen.getByRole('button', { name: 'Access Console' }));
    await waitFor(() => expect(screen.getByText('Sign-in failed. Verify your demonstration credentials.')).toBeTruthy());
    expect(screen.getByLabelText('Admin Password')).toHaveProperty('value', '');
    expect(onNavigate).not.toHaveBeenCalled();
  });
  it('exposes the existing public home link through the isolated navigation callback', () => {
    const onNavigate = vi.fn();
    render(<SuperadminLoginAuthenticationPreviewHarness onNavigate={onNavigate}/>);
    const link = screen.getByRole('link', {name:'SmartPG'});
    expect(link.getAttribute('href')).toBe('/');
    fireEvent.click(link);
    expect(onNavigate).toHaveBeenCalledWith('/');
  });
});
