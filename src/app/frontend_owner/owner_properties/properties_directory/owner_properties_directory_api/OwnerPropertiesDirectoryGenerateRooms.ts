// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';

import type { OwnerPropertiesDirectoryRoomGenerationActorInput, OwnerPropertiesDirectoryCreatedPropertyInput } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_types/OwnerPropertiesDirectoryInitializationTypes';

// Existing synchronous browser-store initialization; called after the property insert.
export function generateOwnerPropertiesDirectoryRooms(data: OwnerPropertiesDirectoryRoomGenerationActorInput, newProp: OwnerPropertiesDirectoryCreatedPropertyInput): void {
  // 3. Optionally generate rooms
  if (data.generateRooms) {
    if ((data.singleRoomsCount || 0) > 0 || (data.doubleRoomsCount || 0) > 0 || (data.tripleRoomsCount || 0) > 0) {
      let roomCounter = 1;
      const createRoomsForType = (count: number, sharing: number) => {
        for (let i = 0; i < count; i++) {
          const roomNumber = `${100 + roomCounter}`; // Sequentially 101, 102...
          const roomId = createId('room');
// @ts-expect-error
          db.insert(STORAGE_KEYS.ROOMS, {
            id: roomId,
            propertyId: newProp.id,
            number: roomNumber,
            floor: 1,
            sharing: sharing,
            rentPerBed: newProp.defaultDeposit || 5000,
            deposit: newProp.defaultDeposit || 5000,
            amenities: [],
            status: 'available',
            photos: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            createdBy: data.ownerId,
            updatedBy: data.ownerId,
            isDeleted: false
          } as unknown);

          // Add Beds
          const bedCodes = ['A', 'B', 'C', 'D', 'E'];
          for(let b = 0; b < sharing; b++) {
// @ts-expect-error
            db.insert(STORAGE_KEYS.BEDS, {
              id: createId('bed'),
              roomId,
              code: bedCodes[b] || `${b+1}`,
              status: 'vacant',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              createdBy: data.ownerId,
              updatedBy: data.ownerId,
              isDeleted: false
            } as unknown);
          }
          roomCounter++;
        }
      };

      createRoomsForType(data.singleRoomsCount || 0, 1);
      createRoomsForType(data.doubleRoomsCount || 0, 2);
      createRoomsForType(data.tripleRoomsCount || 0, 3);
    } else if (newProp.floorsCount > 0) {
      // Fallback legacy behavior
      for (let floor = 1; floor <= newProp.floorsCount; floor++) {
        for (let room = 1; room <= 4; room++) { // 4 rooms per floor
          const roomNumber = `${floor}0${room}`;
          const roomId = createId('room');
// @ts-expect-error
          db.insert(STORAGE_KEYS.ROOMS, {
            id: roomId,
            propertyId: newProp.id,
            number: roomNumber,
            floor: floor,
            sharing: 2,
            rentPerBed: 5000,
            deposit: 5000,
            status: 'available',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            createdBy: data.ownerId,
            updatedBy: data.ownerId,
            isDeleted: false
          } as unknown);

          // 2 beds per room
// @ts-expect-error
          db.insert(STORAGE_KEYS.BEDS, {
            id: createId('bed'), roomId, code: 'A', status: 'vacant', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: data.ownerId, updatedBy: data.ownerId, isDeleted: false
          } as unknown);
// @ts-expect-error
          db.insert(STORAGE_KEYS.BEDS, {
            id: createId('bed'), roomId, code: 'B', status: 'vacant', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: data.ownerId, updatedBy: data.ownerId, isDeleted: false
          } as unknown);
        }
      }
    }
  }

}
