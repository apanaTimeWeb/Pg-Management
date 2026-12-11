// @ts-nocheck
// RESPONSIBILITY: Renders the ManagerAuthLoginMain component.
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';
import Link from 'next/link';
import { MANAGER_AUTH_LOGIN_ROUTES } from '@/app/frontend_manager/manager_auth/auth_login/manager_auth_login_url_config';

import { api } from '@/app/frontend_manager/manager_lib/manager_api/ManagerApi';
import { setSession } from '@/app/frontend_manager/manager_lib/manager_auth/ManagerSession';
import '@/app/homepage.css';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ManagerAuthLoginForm } from '@/app/frontend_manager/manager_auth/auth_login/manager_auth_login_components/ManagerAuthLoginForm';
import { ManagerAuthLoginHero } from '@/app/frontend_manager/manager_auth/auth_login/manager_auth_login_components/ManagerAuthLoginHero';

export function ManagerAuthLoginMain() {
  const router = useRouter();
  const [email, setEmail] = useState('manager3@gmail.com');
  const [password, setPassword] = useState('Manager@123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = api.login({ email, password, expectedRole: 'manager' });
      setSession(user);
      router.push(user.mustChangePassword ? MANAGER_AUTH_LOGIN_ROUTES.firstLogin : MANAGER_AUTH_LOGIN_ROUTES.dashboard);
    } catch (err: any) {
      setError(err.message || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <div className="home-theme min-h-screen flex bg-[var(--bg-light)] font-sans">
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative z-10">
        <div className="absolute top-8 right-8 lg:hidden"><ThemeToggle /></div>
        <div className="absolute top-8 left-8 lg:left-16">
          <Link href={MANAGER_AUTH_LOGIN_ROUTES.home} className="font-bold text-2xl tracking-tight text-[var(--primary-navy)]">
            <span style={{ color: 'var(--primary-teal)' }}>Smart</span>PG
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto mt-16">
          <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-xl mb-6 border border-blue-100 shadow-sm">
            <Shield className="w-8 h-8 text-[var(--primary-teal)]" />
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--primary-navy)] tracking-tight mb-2">
            Manager Login
          </h2>
          <p className="text-sm text-[var(--text-medium)] mb-8">
            Access your specific role dashboard securely.
          </p>

<ManagerAuthLoginForm {...{ email, setEmail, password, setPassword, showPassword, setShowPassword, error, loading, handleLogin }} />

          <div className="mt-8 p-4 bg-[var(--bg-medium)] rounded-[var(--radius-sm)] border border-gray-200 text-xs text-[var(--text-dark)]">
            <strong>Demo Credentials:</strong><br/>
            Email: {email}<br/>
            Password: {password}
          </div>
        </div>
      </div>

<ManagerAuthLoginHero />
    </div>
  );
}
