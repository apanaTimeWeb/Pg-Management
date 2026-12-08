/** Test-only deterministic projections from legacy seed IDs 114, 088; names replaced with synthetic labels.
 * No legacy credentials, contacts, real session, seed side effects or inferred historical data.
 */
import type { AdminDashboardOverviewMetrics, AdminDashboardOverviewRequest, AdminDashboardOverviewSnapshot } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';

export const ADMIN_DASHBOARD_OVERVIEW_TEST_TENANT = { tenantId: 'fixture-tenant', branchId: null, userId: 'fixture-user' } as const;
export const ADMIN_DASHBOARD_OVERVIEW_TEST_MONTH = '2024-08';
const rows = [
  { id: 'fixture-property-1', name: 'Test Property A', rooms: 5, beds: 10, occupied: 7, active: 6,
    collected: 34000, pending: 22000, overdue: 2, complaints: 2,
    expenses: [{ category: 'staff_salary', amount: 40000 }, { category: 'groceries', amount: 18000 },
      { category: 'electricity', amount: 8500 }, { category: 'maintenance', amount: 3500 }],
    vacant: [{ room: '201', bed: 'C' }, { room: '202', bed: 'A' }, { room: '202', bed: 'B' }],
    unpaid: [{ amount: 8000 }, { amount: 8000 }, { amount: 6000 }],
    enquiries: ['Interested', 'Visited', 'Dropped'],
  },
  { id: 'fixture-property-2', name: 'Test Property B', rooms: 3, beds: 5, occupied: 3, active: 3,
    collected: 15000, pending: 11000, overdue: 0, complaints: 1,
    expenses: [{ category: 'staff_salary', amount: 18000 }, { category: 'groceries', amount: 12000 },
      { category: 'electricity', amount: 5500 }],
    vacant: [{ room: '201', bed: 'A' }, { room: '201', bed: 'B' }],
    unpaid: [{ amount: 11000 }], enquiries: ['Interested'],
  },
] as const;
export function createAdminDashboardOverviewFixture(request: AdminDashboardOverviewRequest): AdminDashboardOverviewSnapshot {
  const { selection, tenant, month } = request;
  if (tenant.tenantId !== ADMIN_DASHBOARD_OVERVIEW_TEST_TENANT.tenantId || tenant.userId !== ADMIN_DASHBOARD_OVERVIEW_TEST_TENANT.userId ||
    tenant.branchId !== null || month !== ADMIN_DASHBOARD_OVERVIEW_TEST_MONTH) throw new Error('Unknown fixture scope');
  const selected = rows.filter(row => selection.kind === 'all' || row.id === selection.propertyId);
  if (selected.length === 0) throw new Error('Unknown fixture property');
  const sum = (field: 'rooms' | 'beds' | 'occupied' | 'active' | 'collected' | 'pending' | 'overdue' | 'complaints') =>
    selected.reduce((total, row) => total + row[field], 0);
  const categories = new Map<string, number>();
  for (const row of selected) for (const expense of row.expenses) {
    categories.set(expense.category, (categories.get(expense.category) ?? 0) + expense.amount);
  }
  const expenseBreakdown = Array.from(categories, ([category, amount]) => ({ category, amount }));
  const totalExpenses = expenseBreakdown.reduce((total, item) => total + item.amount, 0);
  const metrics: AdminDashboardOverviewMetrics = {
    totalPGs: selected.length, totalRooms: sum('rooms'), totalBeds: sum('beds'), occupiedBeds: sum('occupied'),
    vacantBeds: selected.reduce((total, row) => total + row.vacant.length, 0),
    occupancyPercent: Math.round(sum('occupied') / sum('beds') * 100), thisMonthCollection: sum('collected'),
    yearlyRevenue: null, pendingRent: sum('pending'), totalExpenses, netProfit: sum('collected') - totalExpenses,
    openComplaints: sum('complaints'), staffPresent: null, messRevenue: null, expenseBreakdown,
    occupancyByProperty: selected.map(row => ({ name: row.name, occupied: row.occupied, total: row.beds })),
    collectionVsPending: [{ month, collected: sum('collected'), pending: sum('pending') }],
    defaulters: selected.flatMap(row => row.unpaid.map(invoice => ({ name: null, room: null, amount: invoice.amount, property: row.name }))),
    vacantBedsList: selected.flatMap(row => row.vacant.map(bed => ({ property: row.name, ...bed }))),
    latestEnquiries: selected.flatMap(row => row.enquiries.map(status => ({ name: null, date: `${month}-01`, status, property: row.name }))),
  };
  return { request: { tenant: { ...tenant }, selection: { ...selection }, month },
    properties: selected.map(row => ({ id: row.id, name: row.name, location: null })), metrics,
    admission: { activeStudents: sum('active'), newStudentsThisMonth: null, expectedRevenue: sum('collected') + sum('pending'),
      pendingDues: sum('pending'), newEnquiries: null, pendingVerification: null, readyToCheckIn: null,
      recentAdmissionActivity: null, overduePayments: sum('overdue'), upcomingCheckouts: null,
      unresolvedComplaintsDetail: null, overduePaymentsDetail: null, upcomingCheckoutsDetail: null },
  };
}
