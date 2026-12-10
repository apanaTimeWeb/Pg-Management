import type { OwnerDashboardOverviewOperationalCalculation } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/owner_dashboard_overview_types/OwnerDashboardOverviewAggregationTypes';

/** Preserve the original complaint status count at its existing orchestration point. */
export function countOwnerDashboardOverviewOpenComplaints(complaints: any[]): number {
    const openComplaints = complaints.filter(c => c.status !== 'resolved').length;
    return openComplaints;
}

/** Original occupancy and operational proxy calculations; no storage reads. */
export function OwnerDashboardOverviewOperationalMetrics(roomIds: any[], contextBeds: any[], staff: any[], wallets: any[]): OwnerDashboardOverviewOperationalCalculation {
    const totalRooms = roomIds.length;
    const totalBeds = contextBeds.length;
    const occupiedBeds = contextBeds.filter(b => b.status === 'Occupied' || b.status === 'occupied').length;
    const vacantBeds = totalBeds - occupiedBeds;
    const occupancyPercent = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

    const staffPresent = staff.length; // Dummy
    const messRevenue = wallets.reduce((sum, w) => sum + (w.balance || 0), 0); // Dummy
    return { totalRooms, totalBeds, occupiedBeds, vacantBeds, occupancyPercent, staffPresent, messRevenue };
}
