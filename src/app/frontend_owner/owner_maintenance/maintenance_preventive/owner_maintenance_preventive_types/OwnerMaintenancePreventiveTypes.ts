export interface OwnerMaintenancePreventiveSampleRow {
  id: string;
  title: string;
  category: string;
  room: string;
  reportedBy: string;
  date: string;
  status: string;
  priority: string;
}

/** Existing browser-store fields consumed by the preventive schedule; not a server DTO. */
export interface OwnerMaintenancePreventiveScheduleRecord {
  id: string;
  propertyId: string;
  asset: string;
  task: string;
  frequency: string;
  lastDone?: string | null;
  nextDue?: string | null;
  status: string;
}
