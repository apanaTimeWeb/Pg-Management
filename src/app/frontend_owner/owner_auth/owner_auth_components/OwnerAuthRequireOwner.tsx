'use client';

import type { ReactNode } from 'react';
import { useOwnerAuthGuard } from '@/app/frontend_owner/owner_auth/owner_auth_hooks/useOwnerAuthGuard';

/** Shared role guard composition; retains the original loading and children presentation. */
export function OwnerAuthRequireOwner({ children }: { children: ReactNode }) {
  const authorized = useOwnerAuthGuard();

  if (!authorized) return <div data-testid="owner_auth-guard-loading" className="min-h-screen flex items-center justify-center bg-page text-primary">Loading Owner Portal...</div>;
  return <>{children}</>;
}
