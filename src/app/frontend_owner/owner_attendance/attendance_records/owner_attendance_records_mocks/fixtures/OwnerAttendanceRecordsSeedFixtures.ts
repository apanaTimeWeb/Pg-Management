// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerAttendanceRecordsSeedRecords(PROP_1_ID: string, PROP_2_ID: string, thisMonth: string, now: string) {
  return [
    { id: 'att_1', staffId: 'staff_1', propertyId: PROP_1_ID, date: thisMonth + '-01', status: 'present', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'att_2', staffId: 'staff_2', propertyId: PROP_1_ID, date: thisMonth + '-01', status: 'present', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'att_3', staffId: 'staff_3', propertyId: PROP_2_ID, date: thisMonth + '-01', status: 'absent', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'att_4', staffId: 'staff_4', propertyId: PROP_1_ID, date: thisMonth + '-01', status: 'present', createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
