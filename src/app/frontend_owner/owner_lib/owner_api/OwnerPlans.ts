// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerSubscriptionPlansCatalogueProjection } from '@/app/frontend_owner/owner_subscription/subscription_plans/owner_subscription_plans_utilities/OwnerSubscriptionPlansCatalogueProjection';

export const plansApi = {
  listPlans: () => {
    const plans = db.getAll<any>(STORAGE_KEYS.PLANS);
    return OwnerSubscriptionPlansCatalogueProjection(plans);
  }
};
