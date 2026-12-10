// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerCrmEnquiriesCreateRecord } from '@/app/frontend_owner/owner_crm/crm_enquiries/owner_crm_enquiries_utilities/OwnerCrmEnquiriesCreateRecord';

import type { BaseEntity } from '@/lib/types';

export interface Enquiry extends BaseEntity {
  propertyId: string;
  name: string;
  email?: string;
  phone: string;
  message?: string;
  status: 'new' | 'contacted' | 'closed';
}

export const enquiriesApi = {
  create(data: Omit<Enquiry, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy' | 'isDeleted' | 'status'>) {
// @ts-expect-error
    const enq: Enquiry = OwnerCrmEnquiriesCreateRecord(data);
    return db.insert(STORAGE_KEYS.ENQUIRIES, enq);
  }
};
