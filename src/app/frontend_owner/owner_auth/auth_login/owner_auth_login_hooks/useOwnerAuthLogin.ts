'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { authApi as api } from '@/app/frontend_owner/owner_lib/owner_api/OwnerAuth';
import { setSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { OWNER_AUTH_LOGIN_DEFAULTS } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_constants/OwnerAuthLoginConstants';
import { OWNER_AUTH_LOGIN_ROUTES } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_url_config';

/** Original synchronous login, session write, redirect and failure/loading handling. */
export function useOwnerAuthLogin() {
  const router = useRouter();
  const [email, setEmail] = useState<string>(OWNER_AUTH_LOGIN_DEFAULTS.email);
  const [password, setPassword] = useState<string>(OWNER_AUTH_LOGIN_DEFAULTS.password);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = api.login({ email, password, expectedRole: 'owner' });
      setSession(user);
      router.push(user.mustChangePassword ? OWNER_AUTH_LOGIN_ROUTES.firstLogin : OWNER_AUTH_LOGIN_ROUTES.dashboard);
    } catch (err: any) {
      setError(err.message || 'Login failed');
      setLoading(false);
    }
  };

  return { email, setEmail, password, setPassword, showPassword, setShowPassword, error, loading, handleLogin };
}
