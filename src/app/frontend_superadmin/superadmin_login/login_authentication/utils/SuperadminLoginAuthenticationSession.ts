import type { SessionUser } from '@/lib/types/models';
import { superadminLoginAuthenticationSessionSchema } from '@/app/frontend_superadmin/superadmin_login/login_authentication/schemas/superadmin_login_authentication_session.schemas';

import { STORAGE_KEYS } from '@/lib/storage/keys';

const SESSION_KEY = STORAGE_KEYS.CURRENT_SESSION;
const SESSION_CHANGE_EVENT = 'spg:superadmin-demonstration-session-change';

// Keep role-specific scope claims out of both old stored and new Superadmin snapshots.
function minimizeSuperadminSession(session: SessionUser): SessionUser {
  if (session.role !== 'superadmin') return session;
  return { id: session.id, role: session.role, name: session.name, email: session.email, mustChangePassword: session.mustChangePassword };
}

/** Untrusted local demonstration identity; never a server authorization decision. */
export function parseSuperadminLoginAuthenticationSession(raw: string | null): SessionUser | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    const parsed = superadminLoginAuthenticationSessionSchema.safeParse(value);
    return parsed.success ? minimizeSuperadminSession(parsed.data) : null;
  } catch { return null; }
}

// Primitive snapshot keeps external-store subscriptions stable between changes.
export function getSessionSnapshot(): string | null {
  if (typeof window === 'undefined') return null;
  try { return window.localStorage.getItem(SESSION_KEY); }
  catch { return null; }
}

export function getSession(): SessionUser | null {
  return parseSuperadminLoginAuthenticationSession(getSessionSnapshot());
}

export function subscribeToSessionChanges(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const onStorage = (event: StorageEvent) => {
    if (event.key === SESSION_KEY || event.key === null) listener();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(SESSION_CHANGE_EVENT, listener);
  window.addEventListener('focus', listener);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(SESSION_CHANGE_EVENT, listener);
    window.removeEventListener('focus', listener);
  };
}

export function setSession(user: SessionUser) {
  if (typeof window === 'undefined') return;
  const parsed = superadminLoginAuthenticationSessionSchema.safeParse(user);
  if (!parsed.success) throw new Error('Invalid demonstration session.');
  const session = minimizeSuperadminSession(parsed.data);
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
}

export function clearSession() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
}
