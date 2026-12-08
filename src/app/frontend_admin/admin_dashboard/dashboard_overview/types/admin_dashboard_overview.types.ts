/** Source-backed UI projections, not a verified server DTO. B03 IDs 022, 061, 062, 088. */
export interface AdminDashboardOverviewTenantScope {
  readonly tenantId: string;
  readonly branchId: string | null;
  readonly userId: string;
}
export type AdminDashboardOverviewPropertySelection =
  | { readonly kind: 'all' }
  | { readonly kind: 'property'; readonly propertyId: string };
export interface AdminDashboardOverviewRequest {
  readonly tenant: AdminDashboardOverviewTenantScope;
  readonly selection: AdminDashboardOverviewPropertySelection;
  /** Explicit reporting month, YYYY-MM; server timezone semantics remain unverified. */
  readonly month: string;
}
export interface AdminDashboardOverviewProperty { id: string; name: string; location: string | null }
export interface AdminDashboardOverviewMetrics {
  totalPGs: number; totalRooms: number; totalBeds: number; occupiedBeds: number;
  vacantBeds: number; occupancyPercent: number | null;
  thisMonthCollection: number; yearlyRevenue: number | null; pendingRent: number;
  totalExpenses: number; netProfit: number; openComplaints: number;
  staffPresent: number | null; messRevenue: number | null;
  expenseBreakdown: { category: string; amount: number }[];
  occupancyByProperty: { name: string; occupied: number; total: number }[];
  collectionVsPending: { month: string; collected: number; pending: number }[] | null;
  defaulters: { name: string | null; room: string | null; amount: number; property: string }[];
  vacantBedsList: { property: string; room: string; bed: string }[];
  latestEnquiries: { name: string | null; date: string; status: string; property: string }[];
}
/** Fields visible only in dashboard/page.tsx preview; null means no verified measurement. */
export interface AdminDashboardOverviewAdmissionPreview {
  activeStudents: number | null; newStudentsThisMonth: number | null;
  expectedRevenue: number | null; pendingDues: number | null;
  newEnquiries: number | null; pendingVerification: number | null; readyToCheckIn: number | null;
  recentAdmissionActivity: { name: string | null; detail: string; status: string }[] | null;
  overduePayments: number | null; upcomingCheckouts: number | null;
  unresolvedComplaintsDetail: string | null; overduePaymentsDetail: string | null;
  upcomingCheckoutsDetail: string | null;
}
export interface AdminDashboardOverviewSnapshot {
  request: AdminDashboardOverviewRequest;
  properties: AdminDashboardOverviewProperty[];
  metrics: AdminDashboardOverviewMetrics;
  admission: AdminDashboardOverviewAdmissionPreview;
}
/** Internal test envelope, never asserted as the backend contract. */
export type AdminDashboardOverviewEnvelope =
  | { success: true; requestId: string; message: string; data: AdminDashboardOverviewSnapshot[];
      meta: { total: number; request: AdminDashboardOverviewRequest } }
  | { success: false; requestId: string; message: string; data: null; errorCode: string; statusCode: number };
