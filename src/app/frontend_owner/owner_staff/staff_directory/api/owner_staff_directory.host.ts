import { teamApi, getActiveTeamOwnerId } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';
import type { OwnerStaffDirectoryTeamPort } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';

/** Production host bridge: delegates unchanged to the existing scoped demo service. No preview fallback. */
export const ownerStaffDirectoryHost: OwnerStaffDirectoryTeamPort = {
  activeOwnerId: () => getActiveTeamOwnerId(),
  listByOwner: ownerId => teamApi.listByOwner(ownerId),
  getTeamMemberById: userId => teamApi.getTeamMemberById(userId),
  createTeamMember: (data, actorId) => teamApi.createTeamMember(data, actorId),
};
