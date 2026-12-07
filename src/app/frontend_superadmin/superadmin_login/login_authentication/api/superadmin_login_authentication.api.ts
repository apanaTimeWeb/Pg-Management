import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { superadminLoginAuthenticationCredentialsSchema } from '@/app/frontend_superadmin/superadmin_login/login_authentication/schemas/superadmin_login_authentication_credentials.schemas';
import { getSession, setSession, clearSession, isSuperadminLoginDemonstrationEnabled } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';

import type { SessionUser, Role, User } from '@/lib/types/models';

export const authApi = {
  login(input: { email: string; password: string; expectedRole?: Role }) {
    if (!isSuperadminLoginDemonstrationEnabled() || typeof window === 'undefined') throw new Error('Local demonstration sign-in is unavailable. A verified server service is required.');
    if (!input || typeof input !== 'object') throw new Error('Invalid demonstration credentials.');
    const { email, password, expectedRole } = input;
    // This role-owned demonstration adapter must not authenticate another role.
    if (expectedRole !== undefined && expectedRole !== 'superadmin') throw new Error('Invalid demonstration role.');
    if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) throw new Error('Invalid demonstration credentials.');
    const credentials = superadminLoginAuthenticationCredentialsSchema.safeParse({ email: email.trim(), password });
    if (!credentials.success) throw new Error('Invalid demonstration credentials.');
    const users = db.getAll<User>(STORAGE_KEYS.USERS);
    // Reject malformed collection envelopes and ambiguous local identity keys.
    if (!Array.isArray(users) || users.some(user => !user || typeof user !== 'object' || typeof user.id !== 'string' || !user.id.trim() || (user.isDeleted !== undefined && typeof user.isDeleted !== 'boolean'))) {
      throw new Error('Invalid local demonstration user collection.');
    }
    if (new Set(users.map(user => user.id)).size !== users.length) throw new Error('Ambiguous demonstration identity.');
    const matchingUsers = users.filter(u => u && u.role === 'superadmin' && typeof u.email === 'string' && u.email.toLowerCase().trim() === email.toLowerCase().trim() && !u.isDeleted && u.status === 'Active');
    if (matchingUsers.length > 1) throw new Error('Ambiguous demonstration identity.');
    const user = matchingUsers[0];
    
    if (!user) throw new Error('User not found or inactive');
    if (!password || user.password !== password) throw new Error('Invalid password');

    const sessionUser: SessionUser = {
      id: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
      mustChangePassword: user.mustChangePassword
    };

    setSession(sessionUser);
    
    return sessionUser;
  },

  logout() { clearSession(); },

  currentUser(): SessionUser | null {
    const session = getSession();
    return session?.role === 'superadmin' ? session : null;
  },

  changePassword(_userId: string, _newPassword: string): never {
    // Never update plaintext credentials through an unauthenticated browser adapter.
    throw new Error('Password change requires a verified server service.');
  }
};
