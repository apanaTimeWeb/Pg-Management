// @ts-nocheck
// DATA FLOW: Mock data → useState → UI
'use client';

import { useState } from 'react';
import { MOCK_PLANS } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/mocks/superadmin_plans_subscriptions_mock_plans';
import type { SuperAdminPlan } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/SuperAdminPlans.types';

export function SuperadminUseSuperAdminPlansData() {
  const [plans] = useState<SuperAdminPlan[]>(MOCK_PLANS as unknown as SuperAdminPlan[]);
  const [loading] = useState(false);

  return {
    plans,
    loading,
    refetch: () => {},
  };
}
