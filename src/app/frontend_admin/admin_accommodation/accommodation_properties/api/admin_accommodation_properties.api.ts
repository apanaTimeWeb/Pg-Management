import type { AdminAccommodationPropertiesCreateDraft, AdminAccommodationPropertiesMutation, AdminAccommodationPropertiesRequest, AdminAccommodationPropertiesScope, AdminAccommodationPropertiesSnapshot } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/types/admin_accommodation_properties.types';

export class AdminAccommodationPropertiesContractMissingError extends Error {
  readonly code = 'CONTRACT_MISSING';
  constructor() { super('Property server contract unavailable'); this.name = 'AdminAccommodationPropertiesContractMissingError'; }
}
/** Every production read, including owner quota and pricing details, denies; no transport or cache fallback. */
export async function getAdminAccommodationProperties(_request: AdminAccommodationPropertiesRequest, _signal?: AbortSignal): Promise<AdminAccommodationPropertiesSnapshot> {
  throw new AdminAccommodationPropertiesContractMissingError();
}
/** All state-changing operations reject, even if called directly. No optimistic success or local persistence. */
export async function mutateAdminAccommodationProperties(_scope: AdminAccommodationPropertiesScope, _operation: AdminAccommodationPropertiesMutation, _signal?: AbortSignal): Promise<never> {
  throw new AdminAccommodationPropertiesContractMissingError();
}
/** Legacy ID105/143 room/bed count preview only; not a quota check, authorization or provisioning. */
export function estimateAdminAccommodationPropertiesProvisioning(draft: Pick<AdminAccommodationPropertiesCreateDraft,
  'generateRooms' | 'floorsCount' | 'singleRoomsCount' | 'doubleRoomsCount' | 'tripleRoomsCount'>):
  { rooms: number; beds: number; mode: 'none' | 'explicit' | 'legacyFloorEstimate' } | null {
  const { generateRooms, floorsCount, singleRoomsCount: s, doubleRoomsCount: d, tripleRoomsCount: t } = draft;
  if (typeof generateRooms !== 'boolean' || ![floorsCount,s,d,t].every(n => Number.isSafeInteger(n) && n >= 0)) return null;
  if (s+d+t > 0) {
    const rooms=s+d+t, beds=s+2*d+3*t;
    return Number.isSafeInteger(rooms) && Number.isSafeInteger(beds) ? { rooms, beds, mode: 'explicit' } : null;
  }
  if (generateRooms && floorsCount>0) {
    const rooms=floorsCount*4, beds=rooms*2;
    return Number.isSafeInteger(beds) ? { rooms, beds, mode: 'legacyFloorEstimate' } : null;
  }
  return { rooms:0, beds:0, mode:'none' };
}
