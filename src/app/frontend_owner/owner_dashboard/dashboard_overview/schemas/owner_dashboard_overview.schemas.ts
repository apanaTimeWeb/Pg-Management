import { z } from 'zod';
import type { OwnerDashboardOverviewFixtureEnvelope, OwnerDashboardOverviewFixtureRequest, OwnerDashboardOverviewMetrics } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/types/owner_dashboard_overview.types';

const id = z.string().min(1).max(128).refine(v => v === v.trim(), { message: 'Non-canonical identifier' });
const text = z.string().max(500);
const count = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
const amount = z.number().finite(); // signed legacy amounts/net profit are permitted
const percent = z.number().int().min(0).max(100);
export const ownerDashboardOverviewMetricsSchema = z.object({
  totalPGs: count, totalRooms: count, totalBeds: count, occupiedBeds: count,
  vacantBeds: count, occupancyPercent: percent, thisMonthCollection: amount,
  yearlyRevenue: amount, pendingRent: amount, totalExpenses: amount, netProfit: amount,
  expenseBreakdown: z.array(z.object({ category: text, amount }).strict()),
  openComplaints: count, staffPresent: count, messRevenue: amount,
  occupancyByProperty: z.array(z.object({ name: text, occupied: count, total: count }).strict()),
  collectionVsPending: z.array(z.object({ month: text, collected: amount, pending: amount }).strict()),
  defaulters: z.array(z.object({ name: text, room: text, amount, property: text }).strict()).max(5),
  vacantBedsList: z.array(z.object({ property: text, room: text, bed: text }).strict()).max(5),
  latestEnquiries: z.array(z.object({ name: text, date: text, status: text, property: text }).strict()).max(5),
}).strict().refine(v => v.occupiedBeds + v.vacantBeds === v.totalBeds &&
  v.occupancyPercent === (v.totalBeds ? Math.round(v.occupiedBeds / v.totalBeds * 100) : 0) &&
  v.occupancyByProperty.every(p => p.occupied <= p.total), { message: 'Inconsistent bed totals' });

export const ownerDashboardOverviewFixtureRequestSchema = z.object({
  scope: z.object({ tenantId: id, branchId: id.nullable(), userId: id, ownerId: id }).strict(),
  selection: id,
}).strict();
export function ownerDashboardOverviewSameFixtureRequest(a: OwnerDashboardOverviewFixtureRequest, b: OwnerDashboardOverviewFixtureRequest): boolean {
  return a.scope.tenantId === b.scope.tenantId && a.scope.branchId === b.scope.branchId &&
    a.scope.userId === b.scope.userId && a.scope.ownerId === b.scope.ownerId && a.selection === b.selection;
}
const success = z.object({ success: z.literal(true), requestId: id, message: text,
  data: z.object({ request: ownerDashboardOverviewFixtureRequestSchema, metrics: ownerDashboardOverviewMetricsSchema.nullable() }).strict(),
}).strict();
const failure = z.object({ success: z.literal(false), requestId: id, message: text,
  data: z.null(), errorCode: id, statusCode: z.number().int().min(400).max(599),
}).strict();
const envelope = z.discriminatedUnion('success', [success, failure]);
/** Validation for isolated test transport, not yet a production read boundary. */
export function parseOwnerDashboardOverviewFixtureEnvelope(input: unknown, expected: OwnerDashboardOverviewFixtureRequest): OwnerDashboardOverviewFixtureEnvelope {
  const result = envelope.parse(input);
  if (result.success && !ownerDashboardOverviewSameFixtureRequest(result.data.request, expected)) {
    throw new Error('Fixture response identity mismatch');
  }
  return result;
}
export function parseOwnerDashboardOverviewMetrics(input: unknown): OwnerDashboardOverviewMetrics {
  return ownerDashboardOverviewMetricsSchema.parse(input);
}
