// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerPropertiesDirectorySeedRecords(PROP_1_ID: string, PROP_2_ID: string, OWNER_ID: string, now: string) {
  return [
    {
      id: PROP_1_ID, ownerId: OWNER_ID,
      name: 'Sunrise PG', slug: 'sunrise-pg', type: 'boys',
      address: '12, MG Road', city: 'Bangalore', pincode: '560001',
      landmark: 'Near Metro Station', description: 'Premium boys PG with all amenities.',
      contactName: 'Satya Prakash', contactPhone: '9876543210',
      floorsCount: 3, amenities: ['wifi', 'meals', 'laundry', 'ac', 'parking'],
      nightEntryTime: '22:00', noticePeriodDays: 30,
      messEnabled: true, visitorCutoff: '20:00',
      defaultDeposit: 10000, rentCycleDate: 1, photos: [],
      bedsPlanned: 30, isDeleted: false,
      createdAt: '2023-01-15T00:00:00Z', updatedAt: now,
      createdBy: OWNER_ID, updatedBy: OWNER_ID,
    },
    {
      id: PROP_2_ID, ownerId: OWNER_ID,
      name: 'Moonlight PG', slug: 'moonlight-pg', type: 'girls',
      address: '45, Brigade Road', city: 'Bangalore', pincode: '560025',
      landmark: 'Near City Mall', description: 'Safe and comfortable girls PG.',
      contactName: 'Satya Prakash', contactPhone: '9876543210',
      floorsCount: 2, amenities: ['wifi', 'meals', 'security', 'cctv'],
      nightEntryTime: '21:00', noticePeriodDays: 30,
      messEnabled: true, visitorCutoff: '19:00',
      defaultDeposit: 8000, rentCycleDate: 1, photos: [],
      bedsPlanned: 20,
      createdAt: '2023-03-10T00:00:00Z', updatedAt: now,
      createdBy: OWNER_ID, updatedBy: OWNER_ID,
    },
  ];
}
