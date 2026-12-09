/** Existing browser-store fields consumed by the AMC view; not a server DTO. */
export interface OwnerMaintenanceContractsRecord {
  id: string;
  propertyId: string;
  service: string;
  vendor: string;
  amount: number;
  frequency: string;
  nextServiceDate?: string | null;
  endDate: string;
  status: string;
  contactPhone: string;
  isDeleted?: boolean;
}
