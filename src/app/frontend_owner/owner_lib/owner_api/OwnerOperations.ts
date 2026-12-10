// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerComplaintsTicketsFilterStoredByProperty } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsFilterStoredByProperty';

export const managerOperationsApi = {
  listComplaints: (propertyId: string) => {
    return OwnerComplaintsTicketsFilterStoredByProperty(db.getAll<any>(STORAGE_KEYS.COMPLAINTS), propertyId);
  }
};
