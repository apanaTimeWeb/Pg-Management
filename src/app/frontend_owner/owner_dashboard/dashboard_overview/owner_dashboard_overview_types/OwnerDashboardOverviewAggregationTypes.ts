import type { OwnerDashboardOverviewMetrics } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/types/owner_dashboard_overview.types';

export interface OwnerDashboardOverviewRevenueCalculation {
  thisMonthCollection: number;
  pendingRent: number;
  currentMonth: string;
}

export interface OwnerDashboardOverviewPropertyMetricInput {
  id: string;
  name: string;
  bedsPlanned: number;
}

export type OwnerDashboardOverviewExpenseCalculation = Pick<OwnerDashboardOverviewMetrics, 'totalExpenses' | 'expenseBreakdown'>;
export type OwnerDashboardOverviewProjectionCalculation = Pick<OwnerDashboardOverviewMetrics, 'occupancyByProperty' | 'collectionVsPending' | 'defaulters' | 'vacantBedsList' | 'latestEnquiries'>;

export type OwnerDashboardOverviewOperationalCalculation = Pick<OwnerDashboardOverviewMetrics, 'totalRooms' | 'totalBeds' | 'occupiedBeds' | 'vacantBeds' | 'occupancyPercent' | 'staffPresent' | 'messRevenue'>;
export type OwnerDashboardOverviewFinancialSummaryCalculation = Pick<OwnerDashboardOverviewMetrics, 'netProfit' | 'yearlyRevenue'>;
