import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { getSession, setSession, clearSession } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';

import type { SessionUser, Role, User } from '@/lib/types/models';

export const authApi = {
  login({ email, password, expectedRole }: { email: string; password: string; expectedRole?: Role }) {
    const users = db.getAll<User>(STORAGE_KEYS.USERS);
    const user = users.find(u => u.email && u.email.toLowerCase().trim() === email.toLowerCase().trim() && !u.isDeleted && u.status === 'Active' && (!expectedRole || u.role === expectedRole));
    
    if (!user) throw new Error('User not found or inactive');
    if (!password || user.password !== password) throw new Error('Invalid password');

    const sessionUser: SessionUser = {
      id: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
      propertyId: user.propertyId,
      ownerId: user.ownerId,
      assignedPropertyIds: user.assignedPropertyIds,
      linkedStudentId: user.linkedStudentId,
      mustChangePassword: user.mustChangePassword
    };

    setSession(sessionUser);
    
    return sessionUser;
  },

  logout() { clearSession(); },

  currentUser(): SessionUser | null { return getSession(); },

  changePassword(_userId: string, _newPassword: string): never {
    // Never update plaintext credentials through an unauthenticated browser adapter.
    throw new Error('Password change requires a verified server service.');
  }
};
