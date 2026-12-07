import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';
import { superadminOwnersDirectoryLegacyRequestSchema } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/schemas/superadmin_owners_directory_legacy_request.schemas';

import type { BaseEntity } from '@/lib/types/models';

export interface OwnerRequest extends BaseEntity {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  city: string;
  pgCount: number;
  bedCount: number;
  planId?: string;
  gst?: string;
  message?: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Hold';
  [key: string]: unknown;
}

// Existing browser demonstration adapter only. Not a server-authorized request service.
export type OwnerRequestInput = Pick<OwnerRequest, 'name' | 'businessName' | 'email' | 'phone' | 'city' | 'pgCount' | 'bedCount' | 'planId' | 'gst' | 'message'>;

// Development/test compatibility only. No browser business storage in production or server rendering.
function assertOwnerRequestDemoStorageAvailable(): void {
  if ((process.env.NODE_ENV !== 'development' && process.env.NODE_ENV !== 'test') || typeof window === 'undefined') {
    throw new Error('Local demonstration storage is unavailable. A verified server service is required.');
  }
}

export const ownerRequestsApi = {
  create(input: OwnerRequestInput) {
    assertOwnerRequestDemoStorageAvailable();
    const parsed = superadminOwnersDirectoryLegacyRequestSchema.safeParse(input);
    if (!parsed.success) throw new Error('Invalid local owner request.');
    const data = parsed.data;
    const req: OwnerRequest = {
      name: data.name,
      businessName: data.businessName,
      email: data.email,
      phone: data.phone,
      city: data.city,
      pgCount: data.pgCount,
      bedCount: data.bedCount,
      planId: data.planId,
      gst: data.gst,
      message: data.message,
      id: createId('req'),
      
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'public',
      updatedBy: 'public',
      isDeleted: false
    };
    return db.insert(STORAGE_KEYS.OWNER_REQUESTS, req);
  },
  
  list() {
    assertOwnerRequestDemoStorageAvailable();
    return db.query<OwnerRequest>(STORAGE_KEYS.OWNER_REQUESTS, r => !r.isDeleted)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  
  getById(id: string) {
    assertOwnerRequestDemoStorageAvailable();
    const record = db.getById<OwnerRequest>(STORAGE_KEYS.OWNER_REQUESTS, id);
    return record && !record.isDeleted ? record : null;
  },
  
  updateStatus(id: string, status: 'Approved' | 'Rejected' | 'Hold', reason?: string) {
    assertOwnerRequestDemoStorageAvailable();
    if (status !== 'Approved' && status !== 'Rejected' && status !== 'Hold') throw new Error('Invalid owner request status.');
    if (reason !== undefined && typeof reason !== 'string') throw new Error('Invalid owner request reason.');
    const current = db.getById<OwnerRequest>(STORAGE_KEYS.OWNER_REQUESTS, id);
    if (!current || current.isDeleted) return null;
    const patch: Partial<OwnerRequest> = { status };
    if (reason) patch.message = reason; // Storing reject reason in message for now
    return db.update<OwnerRequest>(STORAGE_KEYS.OWNER_REQUESTS, id, patch);
  }
};

