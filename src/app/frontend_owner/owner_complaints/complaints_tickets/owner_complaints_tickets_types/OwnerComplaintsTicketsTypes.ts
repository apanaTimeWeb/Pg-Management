export type OwnerComplaintsTicketsView = 'complaints' | 'assignments' | 'history';
export interface OwnerComplaintsTicketsSampleRow {
  id: string;
  title: string;
  category: string;
  room: string;
  reportedBy: string;
  date: string;
  status: string;
  priority: string;
}

/** Existing browser-store UI fields; not a server DTO. */
export interface OwnerComplaintsTicketsOversightRecord {
  id: string;
  propertyId: string;
  studentId: string;
  title: string;
  description?: string;
  category: string;
  priority: string;
  status: string;
  createdAt: string;
  updatedAt?: string;
  isDeleted?: boolean;
}
export interface OwnerComplaintsTicketsOversightStudent { id: string; name?: string }
export interface OwnerComplaintsTicketsOversightMetrics {
  total: number;
  resolved: number;
  pending: number;
  inProgress: number;
  resolutionRate: number;
}
export interface OwnerComplaintsTicketsOversightCategory { name: string; count: number }
export type OwnerComplaintsTicketsOversightNextStatus = 'in_progress' | 'resolved';

/** Fields consumed by the existing read-only maintenance complaint log. */
export interface OwnerComplaintsTicketsLogRecord {
  id: string;
  propertyId: string;
  category: string;
  title: string;
  description?: string;
  priority?: string;
  status?: string;
  createdAt: string;
  isDeleted?: boolean;
}
