import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';
import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import type { BaseEntity, Role, User } from '@/lib/types/models';
import type { Property } from '@/app/frontend_owner/owner_lib/owner_api/owner_properties/OwnerTypes';

export type StaffRoleType = 'manager' | 'cook' | 'guard' | 'cleaner';
export interface StaffPermissions {
  canEditRent: boolean;
  canAddExpense: boolean;
  canOnboardStudent: boolean;
  canBroadcast: boolean;
  canCollectCash: boolean;
}
export interface StaffProfile extends BaseEntity {
  userId: string;
  ownerId: string;
  staffType: StaffRoleType;
  salary: number;
  joinDate: string;
  shift: 'Morning' | 'Evening' | 'Night' | 'Flexible';
  permissions: StaffPermissions;
}
export interface CreateStaffDto {
  name: string;
  email: string;
  phone: string;
  password?: string;
  roleType: StaffRoleType;
  assignedPropertyIds: string[];
  salary: number;
  joinDate: string;
  shift: StaffProfile['shift'];
  permissions?: StaffPermissions;
}
export interface TeamMember {
  user: User;
  profile: StaffProfile;
}

/** Demo-store defense in depth only. A browser session is not server authorization. */
export function getActiveTeamOwnerId(): string | null {
  const session = getSession();
  if (!session || session.role !== 'owner' || !session.id || session.mustChangePassword) return null;
  const owner = db.getById<User>(STORAGE_KEYS.USERS, session.id);
  return owner && owner.role === 'owner' && owner.status === 'Active' &&
    !owner.isDeleted && !owner.mustChangePassword ? owner.id : null;
}

function belongsToOwner(user: User, profile: StaffProfile, ownerId: string): boolean {
  return !user.isDeleted && !profile.isDeleted && user.ownerId === ownerId &&
    profile.ownerId === ownerId && profile.userId === user.id &&
    (user.role === 'manager' || user.role === 'staff');
}

function withoutPassword(user: User): User {
  const copy = { ...user };
  delete copy.password;
  return copy;
}

function scopedMember(userId: string, ownerId: string): TeamMember | null {
  const user = db.getById<User>(STORAGE_KEYS.USERS, userId);
  if (!user) return null;
  const profile = db.getAll<StaffProfile>(STORAGE_KEYS.STAFF)
    .find(p => belongsToOwner(user, p, ownerId));
  return profile ? { user: withoutPassword(user), profile } : null;
}

function normalizePermissions(role: StaffRoleType, permissions?: StaffPermissions): StaffPermissions {
  const allowed = role === 'manager';
  return {
    canEditRent: allowed && permissions?.canEditRent === true,
    canAddExpense: allowed && permissions?.canAddExpense === true,
    canOnboardStudent: allowed && permissions?.canOnboardStudent === true,
    canBroadcast: allowed && permissions?.canBroadcast === true,
    canCollectCash: allowed && permissions?.canCollectCash === true,
  };
}

export const teamApi = {
  createTeamMember: (data: CreateStaffDto, actorId: string): TeamMember => {
    if (getActiveTeamOwnerId() !== actorId || !actorId) throw new Error('Owner access required.');
    if (!['manager', 'cook', 'guard', 'cleaner'].includes(data.roleType)) throw new Error('Invalid staff role.');
    if (typeof data.password !== 'string' || data.password.trim().length < 6) {
      throw new Error('Enter a temporary password of at least 6 characters.');
    }
    const email = data.email.trim();
    if (!email || !data.name.trim() || !data.phone.trim()) throw new Error('Name, email and phone are required.');
    if (!Array.isArray(data.assignedPropertyIds) || data.assignedPropertyIds.length === 0) {
      throw new Error('Please assign at least one property to this staff member.');
    }
    const owned = new Set(db.getAll<Property>(STORAGE_KEYS.PROPERTIES)
      .filter(p => p.ownerId === actorId && !p.isDeleted).map(p => p.id));
    const assignedPropertyIds = [...new Set(data.assignedPropertyIds)];
    if (assignedPropertyIds.some(id => !owned.has(id))) throw new Error('Invalid property assignment.');
    const existingUsers = db.getAll<User>(STORAGE_KEYS.USERS);
    if (existingUsers.some(u => u.email && u.email.trim().toLowerCase() === email.toLowerCase() && !u.isDeleted)) {
      throw new Error('A user with this email already exists.');
    }
    const actualRole: Role = data.roleType === 'manager' ? 'manager' : 'staff';
    const now = new Date().toISOString();
    const newUser: User = {
      id: createId('usr'), name: data.name, email, phone: data.phone,
      // Legacy mock login compares plaintext; replace via a verified server contract, not client hashing.
      password: data.password, role: actualRole, status: 'Active', mustChangePassword: true,
      ownerId: actorId, assignedPropertyIds, createdAt: now, updatedAt: now,
      createdBy: actorId, updatedBy: actorId, isDeleted: false,
    };
    const newProfile: StaffProfile = {
      id: createId('stf'), userId: newUser.id, ownerId: actorId, staffType: data.roleType,
      salary: data.salary, joinDate: data.joinDate, shift: data.shift,
      permissions: normalizePermissions(data.roleType, data.permissions),
      createdAt: now, updatedAt: now, createdBy: actorId, updatedBy: actorId, isDeleted: false,
    };
    // The existing storage wrapper has no transaction primitive. Do not claim atomicity.
    db.insert(STORAGE_KEYS.USERS, newUser);
    db.insert(STORAGE_KEYS.STAFF, newProfile);
    db.insert(STORAGE_KEYS.AUDIT_LOGS, {
      id: createId('aud'), action: 'STAFF_CREATED', actorId, targetId: newUser.id,
      details: `Created ${actualRole} (${data.roleType}) ${data.name}`,
      createdAt: now, updatedAt: now, createdBy: actorId, updatedBy: actorId, isDeleted: false,
    });
    return { user: withoutPassword(newUser), profile: newProfile };
  },
  listByOwner: (ownerId: string): TeamMember[] => {
    if (!ownerId || getActiveTeamOwnerId() !== ownerId) return [];
    const users = db.getAll<User>(STORAGE_KEYS.USERS);
    const members: TeamMember[] = [];
    for (const profile of db.getAll<StaffProfile>(STORAGE_KEYS.STAFF)) {
      const user = users.find(u => belongsToOwner(u, profile, ownerId));
      if (user) members.push({ user: withoutPassword(user), profile });
    }
    return members.sort((a, b) => {
      if (a.user.role !== b.user.role) return a.user.role === 'manager' ? -1 : 1;
      return a.user.name.localeCompare(b.user.name);
    });
  },
  getStaffProfileByUserId: (userId: string): StaffProfile | null => {
    const ownerId = getActiveTeamOwnerId();
    return ownerId ? scopedMember(userId, ownerId)?.profile ?? null : null;
  },
  getTeamMemberById: (userId: string): TeamMember | null => {
    const ownerId = getActiveTeamOwnerId();
    return ownerId ? scopedMember(userId, ownerId) : null;
  },
};
