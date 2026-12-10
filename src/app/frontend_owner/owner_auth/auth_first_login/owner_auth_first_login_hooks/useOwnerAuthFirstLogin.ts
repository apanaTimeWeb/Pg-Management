'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { authApi as api } from '@/app/frontend_owner/owner_lib/owner_api/OwnerAuth';
import { getSession, setSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { OWNER_AUTH_FIRST_LOGIN_ROUTES } from '@/app/frontend_owner/owner_auth/auth_first_login/owner_auth_first_login_url_config';

/** Preserve original synchronous submit, missing-session return, session mutation, loading and redirect. */
export function useOwnerAuthFirstLogin() {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const session = getSession();
      if(!session) return;
      api.changePassword(session.id, newPassword);
      session.mustChangePassword = false;
      setSession(session);
      router.push(OWNER_AUTH_FIRST_LOGIN_ROUTES.dashboard);
    } catch (err: any) {
      setError(err.message || 'Action failed');
      setLoading(false);
    }
  };

  return { newPassword, setNewPassword, showPassword, setShowPassword, error, loading, handleSubmit };
}
