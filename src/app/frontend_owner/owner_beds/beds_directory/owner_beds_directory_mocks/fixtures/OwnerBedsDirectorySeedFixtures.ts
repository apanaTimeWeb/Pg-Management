// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerBedsDirectorySeedRecords(PROP_1_ID: string, PROP_2_ID: string, now: string) {
  return [
    // Room 101 (Sunrise) — 2 beds both occupied
    { id: 'bed_1', roomId: 'room_1', propertyId: PROP_1_ID, code: 'A', status: 'Occupied', studentId: 'student_1', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_2', roomId: 'room_1', propertyId: PROP_1_ID, code: 'B', status: 'Occupied', studentId: 'student_2', createdAt: now, updatedAt: now, isDeleted: false },
    // Room 102 (Sunrise)
    { id: 'bed_3', roomId: 'room_2', propertyId: PROP_1_ID, code: 'A', status: 'Occupied', studentId: 'student_3', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_4', roomId: 'room_2', propertyId: PROP_1_ID, code: 'B', status: 'Occupied', studentId: 'student_4', createdAt: now, updatedAt: now, isDeleted: false },
    // Room 103 (Sunrise) Single
    { id: 'bed_5', roomId: 'room_3', propertyId: PROP_1_ID, code: 'A', status: 'Occupied', studentId: 'student_5', createdAt: now, updatedAt: now, isDeleted: false },
    // Room 201 (Sunrise) Triple — 2 occupied, 1 vacant
    { id: 'bed_6', roomId: 'room_4', propertyId: PROP_1_ID, code: 'A', status: 'Occupied', studentId: 'student_6', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_7', roomId: 'room_4', propertyId: PROP_1_ID, code: 'B', status: 'Occupied', studentId: 'student_7', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_8', roomId: 'room_4', propertyId: PROP_1_ID, code: 'C', status: 'Vacant', studentId: null, createdAt: now, updatedAt: now, isDeleted: false },
    // Room 202 (Sunrise) Vacant
    { id: 'bed_9',  roomId: 'room_5', propertyId: PROP_1_ID, code: 'A', status: 'Vacant', studentId: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_10', roomId: 'room_5', propertyId: PROP_1_ID, code: 'B', status: 'Vacant', studentId: null, createdAt: now, updatedAt: now, isDeleted: false },
    // Moonlight PG
    { id: 'bed_11', roomId: 'room_6', propertyId: PROP_2_ID, code: 'A', status: 'Occupied', studentId: 'student_8', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_12', roomId: 'room_6', propertyId: PROP_2_ID, code: 'B', status: 'Occupied', studentId: 'student_9', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_13', roomId: 'room_7', propertyId: PROP_2_ID, code: 'A', status: 'Occupied', studentId: 'student_10', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_14', roomId: 'room_8', propertyId: PROP_2_ID, code: 'A', status: 'Vacant', studentId: null, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'bed_15', roomId: 'room_8', propertyId: PROP_2_ID, code: 'B', status: 'Vacant', studentId: null, createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
