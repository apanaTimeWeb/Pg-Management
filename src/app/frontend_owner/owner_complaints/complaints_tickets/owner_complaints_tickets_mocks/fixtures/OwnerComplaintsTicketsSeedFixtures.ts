// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerComplaintsTicketsSeedRecords(PROP_1_ID: string, PROP_2_ID: string, now: string) {
  return [
    { id: 'comp_1', propertyId: PROP_1_ID, studentId: 'student_2', title: 'Water leakage in room 101', description: 'There is water leaking from the ceiling near the bathroom.', status: 'open', priority: 'high', category: 'maintenance', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'comp_2', propertyId: PROP_1_ID, studentId: 'student_4', title: 'WiFi not working', description: 'Internet has been down since yesterday morning.', status: 'in_progress', priority: 'medium', category: 'utilities', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'comp_3', propertyId: PROP_2_ID, studentId: 'student_8', title: 'Food quality issue', description: 'The dinner quality has been poor for the past week.', status: 'open', priority: 'medium', category: 'food', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'comp_4', propertyId: PROP_1_ID, studentId: 'student_6', title: 'AC not cooling', description: 'The AC in room 201 is not working properly.', status: 'resolved', priority: 'low', category: 'maintenance', createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
