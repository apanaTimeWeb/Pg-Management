// @ts-nocheck
/** Existing property-creation plan compatibility and capacity policy; no storage access. */
type CapacityPlan = { id: string; maxProperties: number; maxBeds: number };

export function selectOwnerPropertiesDirectoryPlanWithinPropertyLimit<Plan extends CapacityPlan>(plans: Plan[], planId: any, activeProps: unknown[]) {
  // Sometimes seeded plans are 'plan_gold' instead of 'gold' due to seed.ts difference, handle safely:
  const plan = plans.find(p => p.id === planId || `plan_${p.id}` === planId || p.id === `plan_${planId}`) || plans[0];
  
// @ts-expect-error
  if (activeProps.length >= plan.maxProperties) {
// @ts-expect-error
    throw new Error(`Subscription limit reached. Your plan allows max ${plan.maxProperties} properties.`);
  }
  return plan;
}

export function assertOwnerPropertiesDirectoryBedLimit(plan: CapacityPlan | undefined, existingBedsCount: number, newBedsCount: number): void {
// @ts-expect-error
  if (existingBedsCount + newBedsCount > plan.maxBeds) {
// @ts-expect-error
    throw new Error(`Subscription limit reached. Your plan allows max ${plan.maxBeds} beds. You currently have ${existingBedsCount} beds, and are trying to add ${newBedsCount} more.`);
  }
}
