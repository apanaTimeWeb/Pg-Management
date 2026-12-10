'use client';

import { Shield, Eye, EyeOff } from 'lucide-react';
import type { OwnerAuthLoginFormProps } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_types/OwnerAuthLoginTypes';

/** Original native form constraints, controlled inputs, visibility toggle, error and loading state. */
export function OwnerAuthLoginForm({ email, password, showPassword, error, loading, onEmailChange, onPasswordChange, onShowPasswordChange, onSubmit }: OwnerAuthLoginFormProps) {
  return (
          <form className="space-y-5" onSubmit={onSubmit}>
            <div>
              <label className="block text-sm font-semibold text-[var(--text-dark)] mb-1">
                Email address
              </label>
              <input data-testid="owner_auth_login-form-email"
                type="email"
                required
                value={email}
                onChange={e => onEmailChange(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-[var(--radius-sm)] shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-teal)] focus:border-transparent text-primary transition-all"
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[var(--text-dark)] mb-1">
                Password
              </label>
              <div className="relative">
                <input data-testid="owner_auth_login-form-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={e => onPasswordChange(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border border-border rounded-[var(--radius-sm)] shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-teal)] focus:border-transparent text-primary transition-all"
                  placeholder="••••••••"
                />
                <button data-testid="owner_auth_login-form-toggle-password"
                  type="button"
                  onClick={() => onShowPasswordChange(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-secondary focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div data-testid="owner_auth_login-form-error" className="text-red-600 text-sm bg-red-50 border border-red-100 p-3 rounded-[var(--radius-sm)] flex items-center gap-2">
                <Shield className="w-4 h-4" /> {error}
              </div>
            )}

            <button data-testid="owner_auth_login-form-submit"
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-[var(--radius-sm)] shadow-lg text-sm font-bold text-white bg-[var(--primary-teal)] hover:bg-[var(--primary-navy)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--primary-teal)] disabled:opacity-70 transition-all transform hover:-translate-y-0.5 mt-4 flex justify-center items-center gap-2"
            >
              {loading ? 'Signing in...' : 'Sign In Securely'}
            </button>
          </form>
  );
}
