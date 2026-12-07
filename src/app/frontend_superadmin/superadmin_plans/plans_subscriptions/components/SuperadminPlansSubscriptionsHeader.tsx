// @ts-nocheck
// RESPONSIBILITY: Renders the SuperadminPlansSubscriptionsHeader component.
import React from 'react';

import type { SuperadminPlansSubscriptionsHeaderProps } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/SuperadminPlansSubscriptions.types';

export const SuperadminPlansSubscriptionsHeader: React.FC<SuperadminPlansSubscriptionsHeaderProps> = () => {
  return (
    <div>
      <h1 className="text-[22px] font-bold text-primary">Subscription Plans</h1>
      <p className="text-secondary text-sm">Manage pricing and limits for SaaS subscriptions.</p>
    </div>
  );
};
