'use client';
import { useMemo, useSyncExternalStore } from 'react';
import { getSessionSnapshot, parseSuperadminLoginAuthenticationSession, subscribeToSessionChanges } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';

// Undefined is the hydration snapshot, not a confirmed signed-out identity.
function getServerSnapshot(): undefined { return undefined; }
export function useSuperadminLoginAuthenticationSession() {
  const snapshot = useSyncExternalStore<string | null | undefined>(subscribeToSessionChanges, getSessionSnapshot, getServerSnapshot);
  return useMemo(() => ({
    ready: snapshot !== undefined,
    session: parseSuperadminLoginAuthenticationSession(snapshot ?? null),
  }), [snapshot]);
}
