// Existing display shape only; no server authorization or transport contract.


export interface AuditLog {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
  action: string;
  module: string;
  actorId: string;
  actorRole: string;
  details: string;
}

export interface SuperadminDashboardOverviewRequestDisplay {
  id: string;
  name: string;
  businessName: string;
  city: string;
  status: string;
}

export interface SuperadminDashboardOverviewData {
  totalOwners: number;
  totalProperties: number;
  totalRooms: number;
  totalBeds: number;
  totalStudents: number;
  occupiedBeds: number;
  vacantBeds: number;
  maintenanceBeds: number;
  occupancyPercentage: number;
  activePropertiesCount: number;
  openTicketsCount: number;
  pendingTicketsCount: number;
  resolvedTicketsCount: number;
  mrr: number;
  pendingRequestsCount: number;
  expiringPlansCount: number;
  recentActivity: AuditLog[];
  recentOwners: unknown[];
  recentProperties: unknown[];
  pendingRequests: SuperadminDashboardOverviewRequestDisplay[];
}

export interface SuperadminDashboardOverviewKpiGridProps {
  data: SuperadminDashboardOverviewData;
}

export interface SuperadminDashboardOverviewLatestRequestsTableProps {
  requests: SuperadminDashboardOverviewRequestDisplay[];
}

export interface SuperadminDashboardOverviewAcquisitionChartProps {
  data: Array<{ month: string; students: number }>;
}

