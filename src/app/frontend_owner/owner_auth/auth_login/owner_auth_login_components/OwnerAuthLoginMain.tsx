'use client';

import { Shield } from 'lucide-react';
import '@/app/homepage.css';
import { useOwnerAuthLogin } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_hooks/useOwnerAuthLogin';
import { OwnerAuthLoginBrand } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_components/OwnerAuthLoginBrand';
import { OwnerAuthLoginForm } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_components/OwnerAuthLoginForm';
import { OwnerAuthLoginDemo } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_components/OwnerAuthLoginDemo';
import { OwnerAuthLoginHero } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_components/OwnerAuthLoginHero';

/** Compose original Owner login presentation and local login state. */
export function OwnerAuthLoginMain() {
  const { email, setEmail, password, setPassword, showPassword, setShowPassword, error, loading, handleLogin } = useOwnerAuthLogin();

  return (
    <div className="home-theme min-h-screen flex bg-[var(--bg-light)] font-sans">
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative z-10">
        <OwnerAuthLoginBrand />

        <div className="w-full max-w-md mx-auto mt-16">
          <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-xl mb-6 border border-blue-100 shadow-sm">
            <Shield className="w-8 h-8 text-[var(--primary-teal)]" />
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--primary-navy)] tracking-tight mb-2">
            Owner Login
          </h2>
          <p className="text-sm text-[var(--text-medium)] mb-8">
            Access your specific role dashboard securely.
          </p>

          <OwnerAuthLoginForm email={email} password={password} showPassword={showPassword} error={error} loading={loading} onEmailChange={setEmail} onPasswordChange={setPassword} onShowPasswordChange={setShowPassword} onSubmit={handleLogin} />

          <OwnerAuthLoginDemo email={email} password={password} />
        </div>
      </div>

      <OwnerAuthLoginHero />
    </div>
  );
}
