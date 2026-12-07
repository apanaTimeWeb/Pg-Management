// @ts-nocheck
// DATA FLOW: [AI_TODO: Document data flow direction for useSuperadminPlansSubscriptionsActions.ts]
'use client';

import { useState } from 'react';

import { plansApi } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/api/superadmin_plans_subscriptions.api';

import type { SuperadminPlansSubscriptionsPlan } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/SuperadminPlansSubscriptions.types';

export function useSuperadminPlansSubscriptionsActions(refetch: () => void) {
  const [editPlan, setEditPlan] = useState<SuperadminPlansSubscriptionsPlan | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPlan) return;
    
    plansApi.updatePlan(editPlan.id, editPlan as unknown as any);
    setEditPlan(null);
    refetch();
  };

  return {
    editPlan,
    setEditPlan,
    handleSave
  };
}
