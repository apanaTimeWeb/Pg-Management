import type { BaseEntity, User } from '@/lib/types/models';

export function OwnerStaffDirectoryProfileOwnership(user: User, profile: Pick<BaseEntity, 'isDeleted'> & { ownerId: string; userId: string }, ownerId: string): boolean {
  return !user.isDeleted && !profile.isDeleted && user.ownerId === ownerId &&
    profile.ownerId === ownerId && profile.userId === user.id &&
    (user.role === 'manager' || user.role === 'staff');
}
