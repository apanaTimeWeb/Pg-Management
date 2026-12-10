// @ts-nocheck
import type { OwnerRoomsDirectoryBedGenerationInput, OwnerRoomsDirectoryCreatedRoomInput, OwnerRoomsDirectoryBedCreationDependency } from '@/app/frontend_owner/owner_rooms/rooms_directory/owner_rooms_directory_types/OwnerRoomsDirectoryInitializationTypes';

// Existing single-room automatic bed creation using the host bed service.
export function generateOwnerRoomsDirectoryBeds(data: OwnerRoomsDirectoryBedGenerationInput, newRoom: OwnerRoomsDirectoryCreatedRoomInput, bedsApi: OwnerRoomsDirectoryBedCreationDependency): void {
    // Generate Beds automatically based on sharing count
    // A=65, B=66, C=67, etc.
// @ts-expect-error
    for (let i = 0; i < data.sharing; i++) {
      const code = String.fromCharCode(65 + i); // 'A', 'B', 'C', ...
      bedsApi.create({
// @ts-expect-error
        roomId: newRoom.id,
        propertyId: newRoom.propertyId,
        code,
        status: 'available',
        actorId: data.actorId
      });
    }

}
