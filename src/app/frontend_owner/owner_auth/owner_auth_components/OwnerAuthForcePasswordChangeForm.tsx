'use client';

import { AlertTriangle, Key } from 'lucide-react';
import type { OwnerAuthForcePasswordChangeFormProps } from '@/app/frontend_owner/owner_auth/owner_auth_types/OwnerAuthForcePasswordChangeTypes';

/** Original two required fields, error and loading presentation. */
export function OwnerAuthForcePasswordChangeForm({ password, confirmPassword, error, loading, onPasswordChange, onConfirmPasswordChange, onSubmit }: OwnerAuthForcePasswordChangeFormProps) {
  return (
        <form onSubmit={onSubmit} className="p-6 space-y-5">
          {error && (
            <div data-testid="owner_auth-force-password-error" className="p-3 bg-danger-bg border border-danger text-danger rounded-lg text-sm flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-secondary mb-1">New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Key className="h-4 w-4 text-secondary" />
              </div>
              <input data-testid="owner_auth-force-password-new-password"
                type="password"
                required
                className="w-full pl-10 pr-3 py-2.5 bg-input border border rounded-lg focus:outline-none focus:border-primary text-primary"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary mb-1">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Key className="h-4 w-4 text-secondary" />
              </div>
              <input data-testid="owner_auth-force-password-confirm-password"
                type="password"
                required
                className="w-full pl-10 pr-3 py-2.5 bg-input border border rounded-lg focus:outline-none focus:border-primary text-primary"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => onConfirmPasswordChange(e.target.value)}
              />
            </div>
          </div>

          <button data-testid="owner_auth-force-password-submit"
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-hover motion-safe:transition-colors shadow-lg shadow-indigo-500/25 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Password & Continue'}
          </button>
        </form>
  );
}
