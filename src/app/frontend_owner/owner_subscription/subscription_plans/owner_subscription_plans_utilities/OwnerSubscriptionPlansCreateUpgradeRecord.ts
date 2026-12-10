import { createId } from '@/lib/utils/id';

/** Existing self-serve upgrade record only; no settlement, validation or storage operation. */
export function OwnerSubscriptionPlansCreateUpgradeRecord(ownerId: string, newPlanId: string, newPlan: { maxProperties: unknown; maxBeds: unknown; maxStaff: unknown; features: unknown }, now: string) {
  const newSub = {
    id: createId('sub'),
    ownerId,
    planId: newPlanId,
    billingCycle: 'monthly', // default
    maxProperties: newPlan.maxProperties,
    maxBeds: newPlan.maxBeds,
    maxStaff: newPlan.maxStaff,
    features: newPlan.features,
    status: 'active',
    startDate: now,
    endDate: new Date(Date.now() + 30*24*60*60*1000).toISOString(),
    createdAt: now,
    updatedAt: now,
    createdBy: ownerId,
    updatedBy: ownerId,
    isDeleted: false
  };
  return newSub;
}
