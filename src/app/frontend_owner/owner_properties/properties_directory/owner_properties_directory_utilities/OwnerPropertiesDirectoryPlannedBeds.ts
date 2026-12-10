import type { OwnerPropertiesDirectoryRoomGenerationInput } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_types/OwnerPropertiesDirectoryInitializationTypes';

// Existing subscription bed-limit projection, including the legacy fallback.
export function calculateOwnerPropertiesDirectoryPlannedBeds(data: OwnerPropertiesDirectoryRoomGenerationInput): number {
  let newBedsCount = 0;
  if (data.generateRooms) {
    if ((data.singleRoomsCount || 0) > 0 || (data.doubleRoomsCount || 0) > 0 || (data.tripleRoomsCount || 0) > 0) {
      newBedsCount = (data.singleRoomsCount || 0) * 1 + (data.doubleRoomsCount || 0) * 2 + (data.tripleRoomsCount || 0) * 3;
    } else if (data.floorsCount && data.floorsCount > 0) {
      newBedsCount = data.floorsCount * 4 * 2; // legacy fallback: 4 rooms per floor * 2 beds
    }
  }

  return newBedsCount;
}
