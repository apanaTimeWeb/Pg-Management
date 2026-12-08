import type { AdminDashboardOverviewRequest, AdminDashboardOverviewSnapshot } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';

export class AdminDashboardOverviewContractMissingError extends Error {
  readonly code = 'CONTRACT_MISSING';
  constructor() { super('Dashboard server contract unavailable'); this.name = 'AdminDashboardOverviewContractMissingError'; }
}
/** No transport, identity inference, fallback data or legacy storage. Direct calls deny too. */
export async function getAdminDashboardOverview(
  _request: AdminDashboardOverviewRequest, _signal?: AbortSignal,
): Promise<AdminDashboardOverviewSnapshot | null> {
  throw new AdminDashboardOverviewContractMissingError();
}

/** Preserve legacy health weighting (B03 ID 061 L133–137), explicitly mixing selected operations
 * with the consolidated rent balance. This is a UI heuristic, not a backend risk score.
 */
export function deriveAdminDashboardOverviewHealth(
  selected: AdminDashboardOverviewSnapshot, consolidated: AdminDashboardOverviewSnapshot,
): { score: number; grade: 'excellent' | 'good' | 'fair' | 'needsAttention' } | null {
  const a = selected.request, b = consolidated.request;
  if (b.selection.kind !== 'all' || a.month !== b.month || a.tenant.tenantId !== b.tenant.tenantId ||
    a.tenant.branchId !== b.tenant.branchId || a.tenant.userId !== b.tenant.userId) return null;
  const { occupancyPercent, openComplaints, totalPGs } = selected.metrics;
  if (totalPGs === 0 || occupancyPercent === null) return null;
  const pending = consolidated.metrics.pendingRent;
  const score = Math.max(0, Math.min(100, Math.round(occupancyPercent * 0.5 +
    (openComplaints === 0 ? 30 : openComplaints < 3 ? 20 : 10) +
    (pending === 0 ? 20 : pending < 10000 ? 15 : 5))));
  return { score, grade: score >= 85 ? 'excellent' : score >= 70 ? 'good' : score >= 55 ? 'fair' : 'needsAttention' };
}
/** A margin is undefined if there is no revenue; never fabricate 0%. */
export function deriveAdminDashboardOverviewProfitMargin(snapshot: AdminDashboardOverviewSnapshot): number | null {
  const { thisMonthCollection, netProfit } = snapshot.metrics;
  return thisMonthCollection > 0 ? Math.round(netProfit / thisMonthCollection * 100) : null;
}
