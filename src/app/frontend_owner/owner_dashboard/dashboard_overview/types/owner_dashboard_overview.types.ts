/** Local projection copied structurally from the existing OwnerDashboardMetrics interface.
 * Not a server DTO. The shared OwnerDashboard.ts remains the production source under PF-EX-001.
 */
export interface OwnerDashboardOverviewMetrics {
  totalPGs: number;
  totalRooms: number;
  totalBeds: number;
  occupiedBeds: number;
  vacantBeds: number;
  occupancyPercent: number;
  thisMonthCollection: number;
  yearlyRevenue: number;
  pendingRent: number;
  totalExpenses: number;
  netProfit: number;
  expenseBreakdown: { category: string; amount: number }[];
  openComplaints: number;
  staffPresent: number;
  messRevenue: number;
  occupancyByProperty: { name: string; occupied: number; total: number }[];
  collectionVsPending: { month: string; collected: number; pending: number }[];
  defaulters: { name: string; room: string; amount: number; property: string }[];
  vacantBedsList: { property: string; room: string; bed: string }[];
  latestEnquiries: { name: string; date: string; status: string; property: string }[];
}

/** Synthetic fixture identity only; no claim that the legacy session supplies tenant/branch/owner IDs. */
export interface OwnerDashboardOverviewFixtureScope {
  tenantId: string;
  branchId: string | null;
  userId: string;
  ownerId: string;
}
export interface OwnerDashboardOverviewFixtureRequest {
  scope: OwnerDashboardOverviewFixtureScope;
  selection: string; // 'all' or a fixture property ID, matching legacy getOwnerMetrics selection
}
export interface OwnerDashboardOverviewFixtureSnapshot {
  request: OwnerDashboardOverviewFixtureRequest;
  metrics: OwnerDashboardOverviewMetrics | null;
}
/** Test-only envelope; real backend shape remains CONTRACT_MISSING. Null metrics means empty. */
export type OwnerDashboardOverviewFixtureEnvelope =
  | { success: true; requestId: string; message: string; data: OwnerDashboardOverviewFixtureSnapshot }
  | { success: false; requestId: string; message: string; data: null; errorCode: string; statusCode: number };
