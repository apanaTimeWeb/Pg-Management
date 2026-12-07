// DATA FLOW: Mock data → useState → UI
'use client';

import { useState } from 'react';
import { MOCK_PLANS } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/mocks/superadmin_plans_subscriptions_mock_plans';
import type { SuperadminPlansSubscriptionsPlan } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/superadmin_plans_subscriptions.types';

export function useSuperadminPlansSubscriptionsData() {
  const [plans] = useState<SuperadminPlansSubscriptionsPlan[]>(MOCK_PLANS);
  const [loading] = useState(false);

  return {
    plans,
    loading,
    refetch: () => {},
  };
}
