/** Original lowercase occupied predicate and rounded occupancy calculation. Separate from BI UI calculations; no storage reads. */
export function OwnerReportsBusinessIntelligenceLegacyOccupancy(beds: { status?: unknown }[]) {
    const totalBeds = beds.length;
    const occupiedBeds = beds.filter(b => b.status === 'occupied').length;
    const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;
    return { totalBeds, occupiedBeds, occupancyRate };
}
