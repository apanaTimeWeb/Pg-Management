'use client';

import type { OwnerAuthLoginDemoProps } from '@/app/frontend_owner/owner_auth/auth_login/owner_auth_login_types/OwnerAuthLoginTypes';

/** Preserve original live demo text bound to the current form values. */
export function OwnerAuthLoginDemo({ email, password }: OwnerAuthLoginDemoProps) {
  return (
          <div className="mt-8 p-4 bg-[var(--bg-medium)] rounded-[var(--radius-sm)] border border-border text-xs text-[var(--text-dark)]">
            <strong>Demo Credentials:</strong><br/>
            Email: {email}<br/>
            Password: {password}
          </div>
  );
}
