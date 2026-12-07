// @ts-nocheck
export interface SuperadminAnalyticsReportsStats {
  activeOwnersCount: number;
  pendingRequestsCount: number;
  activePropertiesCount: number;
  totalStudentsCount: number;
  mrr: number;
  occupancyPercentage: number;
  openTicketsCount: number;
  expiringPlansCount: number;
  latestRequests: unknown[];
  recentAuditLogs: unknown[];
  ownersByPlan: Array<{ plan: string; count: number }>;
}

export interface SuperadminAnalyticsReportsHeaderProps {}

export interface SuperadminAnalyticsReportsKPIsProps {
  stats: SuperadminAnalyticsReportsStats;
}

export interface SuperadminAnalyticsReportsChartsProps {
  revenueData: Array<{ month: string; revenue: number }>;
  planData: Array<{ name: string; value: number }>;
}

export interface SuperadminAnalyticsReportsTopPropertiesProps {
  // We can pass real data later, but for now we render the mock table.
}
