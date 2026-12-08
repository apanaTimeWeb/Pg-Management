/** TEST ONLY. Synthetic input, source-derived aggregation formulas from legacy OwnerDashboard.ts.
 * No production seed, storage, PII or external resource access. No verified financial history.
 */
import type { OwnerDashboardOverviewFixtureRequest, OwnerDashboardOverviewFixtureScope, OwnerDashboardOverviewFixtureSnapshot, OwnerDashboardOverviewMetrics } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/types/owner_dashboard_overview.types';
import { ownerDashboardOverviewFixtureRequestSchema, ownerDashboardOverviewSameFixtureRequest, parseOwnerDashboardOverviewMetrics } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/schemas/owner_dashboard_overview.schemas';

export const OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES = Object.freeze({
  a: Object.freeze({ tenantId: 'fixture-owner-tenant-a', branchId: null, userId: 'fixture-owner-user-a', ownerId: 'fixture-owner-a' }),
  b: Object.freeze({ tenantId: 'fixture-owner-tenant-b', branchId: 'fixture-owner-branch-b', userId: 'fixture-owner-user-b', ownerId: 'fixture-owner-b' }),
} satisfies Record<string, OwnerDashboardOverviewFixtureScope>);
export const OWNER_DASHBOARD_OVERVIEW_FIXTURE_PROPERTIES = Object.freeze({
  a: Object.freeze([Object.freeze({ id: 'fixture-owner-pg-a1', name: 'Fixture PG A1' }), Object.freeze({ id: 'fixture-owner-pg-a2', name: 'Fixture PG A2' })]),
  b: Object.freeze([Object.freeze({ id: 'fixture-owner-pg-b1', name: 'Fixture PG B1' })]),
});
// A1/A2: anonymized aggregates from legacy owner_mock_seed.ts rooms/beds/invoices/expenses/complaints.
// B1: intentionally synthetic independent scope and positive-profit edge case; amounts in INR.
const samples = [
  { id: 'fixture-owner-pg-a1', name: 'Fixture PG A1', rooms: 5, beds: 10, occupied: 7, collected: 34000, pending: 22000, expenses: [40000, 3500, 18000, 8500, 0], complaints: 2, staff: ['fixture-staff-1', 'fixture-staff-2', 'fixture-staff-4'] },
  { id: 'fixture-owner-pg-a2', name: 'Fixture PG A2', rooms: 3, beds: 5, occupied: 3, collected: 15000, pending: 11000, expenses: [18000, 0, 12000, 5500, 0], complaints: 1, staff: ['fixture-staff-3', 'fixture-staff-4'] },
  { id: 'fixture-owner-pg-b1', name: 'Fixture PG B1', rooms: 2, beds: 4, occupied: 4, collected: 5000, pending: 0, expenses: [1000, 200, 100, 0, 0], complaints: 0, staff: ['fixture-staff-b'] },
] as const;
export function ownerDashboardOverviewFixtureRequest(input: OwnerDashboardOverviewFixtureRequest): OwnerDashboardOverviewFixtureRequest {
  const request = ownerDashboardOverviewFixtureRequestSchema.parse(input);
  const group = (['a', 'b'] as const).find(key => ownerDashboardOverviewSameFixtureRequest(request, { scope: OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES[key], selection: request.selection }));
  if (!group || (request.selection !== 'all' && !OWNER_DASHBOARD_OVERVIEW_FIXTURE_PROPERTIES[group].some(p => p.id === request.selection))) {
    throw new Error('Fixture scope denied');
  }
  return request;
}
export function createOwnerDashboardOverviewFixture(input: OwnerDashboardOverviewFixtureRequest): OwnerDashboardOverviewFixtureSnapshot {
  const request = ownerDashboardOverviewFixtureRequest(input);
  const group = request.scope.tenantId === OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES.a.tenantId ? 'a' : 'b';
  const rows = samples.filter(p => OWNER_DASHBOARD_OVERVIEW_FIXTURE_PROPERTIES[group].some(x => x.id === p.id) && (request.selection === 'all' || p.id === request.selection));
  const sum = (f: (row: (typeof samples)[number]) => number) => rows.reduce((total, row) => total + f(row), 0);
  const totalBeds = sum(p => p.beds), occupiedBeds = sum(p => p.occupied);
  const thisMonthCollection = sum(p => p.collected), pendingRent = sum(p => p.pending);
  const expenseBreakdown = ['staff_salary', 'maintenance', 'groceries', 'electricity', 'water'].map((category, i) => ({ category, amount: sum(p => p.expenses[i] ?? 0) })).filter(e => e.amount > 0 || ['staff_salary', 'maintenance', 'groceries'].includes(e.category));
  const totalExpenses = expenseBreakdown.reduce((s, e) => s + e.amount, 0);
  const metrics: OwnerDashboardOverviewMetrics = {
    totalPGs: rows.length, totalRooms: sum(p => p.rooms), totalBeds, occupiedBeds,
    vacantBeds: totalBeds - occupiedBeds, occupancyPercent: totalBeds ? Math.round(occupiedBeds / totalBeds * 100) : 0,
    thisMonthCollection, yearlyRevenue: thisMonthCollection * 12, pendingRent, totalExpenses,
    netProfit: thisMonthCollection - totalExpenses, expenseBreakdown, openComplaints: sum(p => p.complaints),
    staffPresent: new Set(rows.flatMap((p): string[] => [...p.staff])).size, messRevenue: 0, // no wallet proxy or fabricated mess receipts
    occupancyByProperty: rows.map(p => ({ name: p.name, occupied: p.occupied, total: p.beds })),
    // Preserve the legacy estimate shape and coefficients solely for parity tests.
    collectionVsPending: [{ month: 'Jun', collected: thisMonthCollection * 0.8, pending: pendingRent * 1.2 },
      { month: 'Jul', collected: thisMonthCollection * 0.9, pending: pendingRent * 1.1 },
      { month: 'Aug', collected: thisMonthCollection, pending: pendingRent }],
    // No actual persons or room assignments; unused legacy table fields remain empty.
    defaulters: [], vacantBedsList: [], latestEnquiries: [],
  };
  return { request, metrics: parseOwnerDashboardOverviewMetrics(metrics) };
}
