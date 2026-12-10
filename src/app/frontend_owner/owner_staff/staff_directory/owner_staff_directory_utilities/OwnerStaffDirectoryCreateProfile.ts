import { createId } from '@/lib/utils/id';
import type { User } from '@/lib/types/models';
import type { CreateStaffDto, StaffRoleType, StaffPermissions } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';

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

export function OwnerStaffDirectoryCreateProfile(data: Pick<CreateStaffDto, 'roleType' | 'salary' | 'joinDate' | 'shift' | 'permissions'>, newUser: Pick<User, 'id'>, actorId: string, now: string) {
  const newProfile = {
    id: createId('stf'), userId: newUser.id, ownerId: actorId, staffType: data.roleType,
    salary: data.salary, joinDate: data.joinDate, shift: data.shift,
    permissions: normalizePermissions(data.roleType, data.permissions),
    createdAt: now, updatedAt: now, createdBy: actorId, updatedBy: actorId, isDeleted: false,
  };
  return newProfile;
}
