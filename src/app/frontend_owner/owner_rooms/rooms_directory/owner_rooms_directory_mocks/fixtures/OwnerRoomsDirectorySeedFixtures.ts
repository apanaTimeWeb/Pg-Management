// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerRoomsDirectorySeedRecords(PROP_1_ID: string, PROP_2_ID: string, now: string) {
  return [
    // Sunrise PG
    { id: 'room_1', propertyId: PROP_1_ID, roomNumber: '101', floor: 1, type: 'Double', capacity: 2, rentAmount: 8000, status: 'Occupied', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'room_2', propertyId: PROP_1_ID, roomNumber: '102', floor: 1, type: 'Double', capacity: 2, rentAmount: 8000, status: 'Occupied', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'room_3', propertyId: PROP_1_ID, roomNumber: '103', floor: 1, type: 'Single', capacity: 1, rentAmount: 12000, status: 'Occupied', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'room_4', propertyId: PROP_1_ID, roomNumber: '201', floor: 2, type: 'Triple', capacity: 3, rentAmount: 6000, status: 'Partially Occupied', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'room_5', propertyId: PROP_1_ID, roomNumber: '202', floor: 2, type: 'Double', capacity: 2, rentAmount: 8000, status: 'Vacant', createdAt: now, updatedAt: now, isDeleted: false },
    // Moonlight PG
    { id: 'room_6', propertyId: PROP_2_ID, roomNumber: '101', floor: 1, type: 'Double', capacity: 2, rentAmount: 7500, status: 'Occupied', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'room_7', propertyId: PROP_2_ID, roomNumber: '102', floor: 1, type: 'Single', capacity: 1, rentAmount: 11000, status: 'Occupied', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'room_8', propertyId: PROP_2_ID, roomNumber: '201', floor: 2, type: 'Double', capacity: 2, rentAmount: 7500, status: 'Vacant', createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
