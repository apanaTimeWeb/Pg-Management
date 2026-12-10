import type { OwnerDashboardOverviewPropertyMetricInput, OwnerDashboardOverviewProjectionCalculation } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/owner_dashboard_overview_types/OwnerDashboardOverviewAggregationTypes';

// Retains existing projection order, dummy values, fallbacks, and enquiry sort behavior.
export function buildOwnerDashboardOverviewProjections(
  contextProps: OwnerDashboardOverviewPropertyMetricInput[],
  rooms: any[],
  beds: any[],
  contextBeds: any[],
  invoices: any[],
  students: any[],
  enquiries: any[],
  thisMonthCollection: number,
  pendingRent: number
): OwnerDashboardOverviewProjectionCalculation {
    // Charts
    const occupancyByProperty = contextProps.map(p => {
      const pRooms = rooms.filter(r => r.propertyId === p.id).map(r => r.id);
      const pBeds = beds.filter(b => pRooms.includes(b.roomId));
      return {
        name: (p as any).name,
        total: pBeds.length || p.bedsPlanned,
        occupied: pBeds.filter(b => b.status === 'Occupied' || b.status === 'occupied').length
      };
    });

    const collectionVsPending = [
      { month: 'Jun', collected: thisMonthCollection * 0.8, pending: pendingRent * 1.2 },
      { month: 'Jul', collected: thisMonthCollection * 0.9, pending: pendingRent * 1.1 },
      { month: 'Aug', collected: thisMonthCollection, pending: pendingRent }
    ];

    // Tables
    const defaulters = invoices
      .filter(i => i.status.toLowerCase() !== 'paid' && i.amount > 0)
      .map(i => {
        const student = students.find(t => t.id === i.studentId);
        const prop = contextProps.find(p => p.id === student?.propertyId);
        return {
          name: student?.name || 'Unknown',
          room: '101', // Dummy mapped
          amount: i.amount,
          property: prop?.name || 'Unknown'
        };
      }).slice(0, 5);

    const vacantBedsList = contextBeds
      .filter(b => b.status !== 'Occupied' && b.status !== 'occupied')
      .map(b => {
        const r = rooms.find(r => r.id === b.roomId);
        const p = contextProps.find(p => p.id === r?.propertyId);
        return {
          property: p?.name || 'Unknown',
          room: r?.roomNumber || 'Unknown',
          bed: b.code || 'A'
        };
      }).slice(0, 5);

    const latestEnquiries = enquiries
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .map(e => {
        const p = contextProps.find(p => p.id === e.propertyId);
        return {
          name: e.name,
          date: new Date(e.createdAt).toLocaleDateString(),
          status: e.status,
          property: p?.name || 'Unknown'
        };
      }).slice(0, 5);

    return { occupancyByProperty, collectionVsPending, defaulters, vacantBedsList, latestEnquiries };
}
