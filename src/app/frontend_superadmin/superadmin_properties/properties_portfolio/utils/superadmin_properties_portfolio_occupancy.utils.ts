/**
 * Calculates the visual occupancy-bar width from local bed counts.
 * Returns null for missing/invalid capacity or occupancy; valid over-capacity counts cap only the visual bar.
 * Does not infer actual user counts or impose a server-side capacity rule.
 */
export function superadminPropertiesPortfolioOccupancyPercent(occupied: number, total: number): number | null {
  if (!Number.isFinite(occupied) || !Number.isFinite(total) || occupied < 0 || total <= 0) return null;
  return Math.min(100, (occupied / total) * 100);
}
