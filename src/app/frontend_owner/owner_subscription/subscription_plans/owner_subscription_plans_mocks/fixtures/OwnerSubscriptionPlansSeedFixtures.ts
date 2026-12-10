// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerSubscriptionPlansSeedRecords(OWNER_ID: string, now: string) {
  return [{
    id: 'sub_1', ownerId: OWNER_ID, planId: 'p2', planName: 'Premium',
    status: 'active', price: 2499, billingCycle: 'monthly',
    startDate: '2024-01-01', endDate: '2025-01-01',
    maxProperties: 5, maxBeds: 500,
    createdAt: now, updatedAt: now, isDeleted: false
  }];
}
