// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerNoticesAnnouncementsSeedRecords(PROP_1_ID: string, PROP_2_ID: string, now: string) {
  return [
    { id: 'not_1', propertyId: PROP_1_ID, title: 'Maintenance Shutdown - Water Supply', content: 'Water supply will be shut down on Sunday from 10 AM to 2 PM for tank cleaning.', priority: 'high', targetRole: 'all', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'not_2', propertyId: PROP_1_ID, title: 'Rent Due Reminder', content: 'Please pay your monthly rent by the 5th of every month to avoid late fees.', priority: 'medium', targetRole: 'student', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'not_3', propertyId: PROP_2_ID, title: 'New Mess Menu', content: 'Updated mess menu for the month. Please check with the warden for details.', priority: 'low', targetRole: 'student', createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
