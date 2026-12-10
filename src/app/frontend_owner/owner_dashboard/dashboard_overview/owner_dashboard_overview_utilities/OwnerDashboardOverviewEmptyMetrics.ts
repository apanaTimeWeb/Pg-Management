import type { OwnerDashboardOverviewMetrics } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/types/owner_dashboard_overview.types';

/** Original no-property result; each call constructs fresh arrays. */
export function OwnerDashboardOverviewEmptyMetrics(): OwnerDashboardOverviewMetrics {
      return {
        totalPGs: 0, totalRooms: 0, totalBeds: 0, occupiedBeds: 0, vacantBeds: 0, occupancyPercent: 0,
        thisMonthCollection: 0, yearlyRevenue: 0, pendingRent: 0, totalExpenses: 0, netProfit: 0, openComplaints: 0, staffPresent: 0, messRevenue: 0,
        expenseBreakdown: [],
        occupancyByProperty: [], collectionVsPending: [], defaulters: [], vacantBedsList: [], latestEnquiries: []
      };
}
