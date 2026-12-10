'use client';

import { Shield } from 'lucide-react';
import '@/app/homepage.css';
import { useOwnerAuthFirstLogin } from '@/app/frontend_owner/owner_auth/auth_first_login/owner_auth_first_login_hooks/useOwnerAuthFirstLogin';
import { OwnerAuthFirstLoginBrand } from '@/app/frontend_owner/owner_auth/auth_first_login/owner_auth_first_login_components/OwnerAuthFirstLoginBrand';
import { OwnerAuthFirstLoginForm } from '@/app/frontend_owner/owner_auth/auth_first_login/owner_auth_first_login_components/OwnerAuthFirstLoginForm';
import { OwnerAuthFirstLoginHero } from '@/app/frontend_owner/owner_auth/auth_first_login/owner_auth_first_login_components/OwnerAuthFirstLoginHero';

/** Compose original First Login presentation and local password state. */
export function OwnerAuthFirstLoginMain() {
  const { newPassword, setNewPassword, showPassword, setShowPassword, error, loading, handleSubmit } = useOwnerAuthFirstLogin();

  return (
    <div className="home-theme min-h-screen flex bg-[var(--bg-light)] font-sans">
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative z-10">
        <OwnerAuthFirstLoginBrand />

        <div className="w-full max-w-md mx-auto mt-16">
          <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-xl mb-6 border border-blue-100 shadow-sm">
            <Shield className="w-8 h-8 text-[var(--primary-teal)]" />
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--primary-navy)] tracking-tight mb-2">
            Set Your Password
          </h2>
          <p className="text-sm text-[var(--text-medium)] mb-8">
            Please set a permanent password to continue to the Owner dashboard.
          </p>

          <OwnerAuthFirstLoginForm newPassword={newPassword} showPassword={showPassword} error={error} loading={loading} onPasswordChange={setNewPassword} onShowPasswordChange={setShowPassword} onSubmit={handleSubmit} />
        </div>
      </div>

      <OwnerAuthFirstLoginHero />
    </div>
  );
}
