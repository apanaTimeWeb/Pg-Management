'use client';

import type { ComponentProps } from 'react';
import { OwnerDashboardOverviewStatCards } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/components/OwnerDashboardOverviewStatCards';

/** PF-EX-001: temporary compatibility component for existing imports. */
export function OwnerDashboardStatCards(props: ComponentProps<typeof OwnerDashboardOverviewStatCards>) {
  return <OwnerDashboardOverviewStatCards {...props} />;
}
