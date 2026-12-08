import { z } from 'zod';
import type { AdminDashboardOverviewEnvelope, AdminDashboardOverviewRequest, AdminDashboardOverviewSnapshot } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';

const id = z.string().min(1).max(256).refine(value => value.trim() === value && value.length > 0);
const count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const money = z.number().finite().nonnegative();
const text = z.string().min(1);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const date = z.iso.date();
export const adminDashboardOverviewRequestSchema = z.strictObject({
  tenant: z.strictObject({ tenantId: id, branchId: id.nullable(), userId: id }),
  selection: z.discriminatedUnion('kind', [z.strictObject({ kind: z.literal('all') }),
    z.strictObject({ kind: z.literal('property'), propertyId: id })]), month,
}) satisfies z.ZodType<AdminDashboardOverviewRequest>;
const property = z.strictObject({ id, name: text, location: text.nullable() });
const metrics = z.strictObject({
  totalPGs: count, totalRooms: count, totalBeds: count, occupiedBeds: count, vacantBeds: count,
  occupancyPercent: z.number().min(0).max(100).nullable(), thisMonthCollection: money,
  yearlyRevenue: money.nullable(), pendingRent: money, totalExpenses: money, netProfit: z.number().finite(),
  openComplaints: count, staffPresent: count.nullable(), messRevenue: money.nullable(),
  expenseBreakdown: z.array(z.strictObject({ category: text, amount: money })),
  occupancyByProperty: z.array(z.strictObject({ name: text, occupied: count, total: count })),
  collectionVsPending: z.array(z.strictObject({ month, collected: money, pending: money })).nullable(),
  defaulters: z.array(z.strictObject({ name: text.nullable(), room: text.nullable(), amount: money, property: text })),
  vacantBedsList: z.array(z.strictObject({ property: text, room: text, bed: text })),
  latestEnquiries: z.array(z.strictObject({ name: text.nullable(), date, status: text, property: text })),
}).refine(m => m.occupiedBeds + m.vacantBeds <= m.totalBeds &&
  m.occupancyByProperty.every(p => p.occupied <= p.total), { message: 'Inconsistent bed counts' });
const admission = z.strictObject({
  activeStudents: count.nullable(), newStudentsThisMonth: count.nullable(), expectedRevenue: money.nullable(),
  pendingDues: money.nullable(), newEnquiries: count.nullable(), pendingVerification: count.nullable(),
  readyToCheckIn: count.nullable(), recentAdmissionActivity: z.array(z.strictObject({
    name: text.nullable(), detail: text, status: text,
  })).nullable(), overduePayments: count.nullable(), upcomingCheckouts: count.nullable(),
  unresolvedComplaintsDetail: text.nullable(), overduePaymentsDetail: text.nullable(), upcomingCheckoutsDetail: text.nullable(),
});
export const adminDashboardOverviewSnapshotSchema = z.strictObject({
  request: adminDashboardOverviewRequestSchema, properties: z.array(property), metrics, admission,
}).refine(s => new Set(s.properties.map(p => p.id)).size === s.properties.length &&
  s.metrics.totalPGs === s.properties.length && (s.request.selection.kind === 'all' ||
  (s.properties.length === 1 && s.properties[0]?.id === s.request.selection.propertyId)),
  { message: 'Inconsistent property scope' }) satisfies z.ZodType<AdminDashboardOverviewSnapshot>;
export const adminDashboardOverviewEnvelopeSchema = z.discriminatedUnion('success', [
  z.strictObject({ success: z.literal(true), requestId: id, message: text,
    data: z.array(adminDashboardOverviewSnapshotSchema).max(1),
    meta: z.strictObject({ total: count, request: adminDashboardOverviewRequestSchema }) }),
  z.strictObject({ success: z.literal(false), requestId: id, message: text, data: z.null(),
    errorCode: id, statusCode: z.number().int().min(400).max(599) }),
]) satisfies z.ZodType<AdminDashboardOverviewEnvelope>;

export function adminDashboardOverviewSameRequest(a: AdminDashboardOverviewRequest, b: AdminDashboardOverviewRequest): boolean {
  return a.tenant.tenantId === b.tenant.tenantId && a.tenant.branchId === b.tenant.branchId &&
    a.tenant.userId === b.tenant.userId && a.month === b.month && a.selection.kind === b.selection.kind &&
    (a.selection.kind === 'all' || (b.selection.kind === 'property' && a.selection.propertyId === b.selection.propertyId));
}
/** For mock envelope verification only. Scope echo is not server authentication. */
export function parseAdminDashboardOverviewEnvelope(input: unknown, expected: AdminDashboardOverviewRequest): AdminDashboardOverviewEnvelope {
  const parsed = adminDashboardOverviewEnvelopeSchema.parse(input);
  if (parsed.success && (parsed.meta.total !== parsed.data.length ||
    !adminDashboardOverviewSameRequest(parsed.meta.request, expected) ||
    parsed.data.some(row => !adminDashboardOverviewSameRequest(row.request, expected)))) {
    throw new Error('Dashboard response scope mismatch');
  }
  return parsed;
}
