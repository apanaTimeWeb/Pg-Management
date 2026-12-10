'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import type { SessionUser } from '@/lib/types';
import { authApi as api } from '@/app/frontend_login/login_lib/login_api/LoginAuth';
import { getSession } from '@/app/frontend_login/login_lib/login_auth/LoginSession';
import { OWNER_AUTH_FORCE_PASSWORD_MIN_LENGTH } from '@/app/frontend_owner/owner_auth/owner_auth_constants/OwnerAuthForcePasswordChangeConstants';

/** Original modal state and synchronous submit; visible form supplies the same user. */
export function useOwnerAuthForcePasswordChange(onSuccess: () => void) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent, user: SessionUser) => {
    e.preventDefault();
    setError('');

    if (password.length < OWNER_AUTH_FORCE_PASSWORD_MIN_LENGTH) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      api.changePassword(user.id, password);
      
      // Update session to reflect password changed
      const currentSession = getSession();
      if (currentSession) {
        currentSession.mustChangePassword = false;
        localStorage.setItem('spg_current_session', JSON.stringify(currentSession));
      }
      
      onSuccess();
    } catch (err: any) {
      setError((err as any).message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return { password, setPassword, confirmPassword, setConfirmPassword, error, loading, handleSubmit };
}
