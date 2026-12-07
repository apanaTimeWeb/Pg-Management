import type { SessionUser } from '@/lib/types/models';
import { superadminLoginAuthenticationSessionSchema } from '@/app/frontend_superadmin/superadmin_login/login_authentication/schemas/superadmin_login_authentication_session.schemas';

const SESSION_KEY = 'spg_current_session';

/** Untrusted local demonstration identity; never a server authorization decision. */
export function parseSuperadminLoginAuthenticationSession(raw: string | null): SessionUser | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    const parsed = superadminLoginAuthenticationSessionSchema.safeParse(value);
    return parsed.success ? parsed.data : null;
  } catch { return null; }
}

export function getSession(): SessionUser | null {
  if (typeof window === 'undefined') return null;
  try { return parseSuperadminLoginAuthenticationSession(localStorage.getItem(SESSION_KEY)); }
  catch { return null; }
}

export function setSession(user: SessionUser) {
  if (typeof window === 'undefined') return;
  const parsed = superadminLoginAuthenticationSessionSchema.safeParse(user);
  if (!parsed.success) throw new Error('Invalid demonstration session.');
  localStorage.setItem(SESSION_KEY, JSON.stringify(parsed.data));
}

export function clearSession() {
  if (typeof window !== 'undefined') localStorage.removeItem(SESSION_KEY);
}
