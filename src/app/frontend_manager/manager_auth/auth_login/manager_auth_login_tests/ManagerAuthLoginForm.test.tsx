import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ManagerAuthLoginForm } from '../manager_auth_login_components/ManagerAuthLoginForm';

describe('Manager login accessible controls', () => {
  it('names the existing credentials and invokes the visibility callback without submitting', () => {
    const show = vi.fn(), submit = vi.fn();
    const props = { email: '', setEmail: vi.fn(), password: '', setPassword: vi.fn(), showPassword: false, setShowPassword: show, error: '', loading: false, handleLogin: submit };
    const { rerender } = render(<ManagerAuthLoginForm {...props} />);
    expect(screen.getByLabelText('Email address')).toBeTruthy();
    expect(screen.getByLabelText('Password')).toHaveProperty('type', 'password');
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(show).toHaveBeenCalledWith(true);
    expect(submit).not.toHaveBeenCalled();
    rerender(<ManagerAuthLoginForm {...props} showPassword />);
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeTruthy();
    expect(screen.getByLabelText('Password')).toHaveProperty('type', 'text');
  });
});
