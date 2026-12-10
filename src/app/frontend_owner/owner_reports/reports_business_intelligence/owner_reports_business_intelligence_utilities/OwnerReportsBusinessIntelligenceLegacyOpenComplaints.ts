/** Original non-resolved count on the legacy service's supplied complaint records. Separate from BI UI calculations; no storage reads. */
export function OwnerReportsBusinessIntelligenceLegacyOpenComplaints(complaints: { status?: unknown }[]) {
    const openComplaints = complaints.filter(c => c.status !== 'resolved').length;
    return openComplaints;
}
