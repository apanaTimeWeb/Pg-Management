// @ts-nocheck
import type { BaseEntity } from '@/lib/storage/db';

export interface AuditLog extends BaseEntity {
  action: string;
  module: string;
  actorId: string;
  actorRole: string;
  details: string;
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
  recentOwners: any[];
  recentProperties: any[];
  pendingRequests: any[];
}

export interface SuperadminDashboardOverviewKpiGridProps {
  data: SuperadminDashboardOverviewData;
}

export interface SuperadminDashboardOverviewLatestRequestsTableProps {
  requests: any[];
}

export interface SuperadminDashboardOverviewAcquisitionChartProps {
  data: unknown[];
}

