import { superadminOwnersDirectoryStoredRowsSchema, superadminOwnersDirectoryStoredRecordSchema } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/schemas/superadmin_owners_directory_stored_record.schemas';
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

/** Validate local records before exposing them or selecting a mutation target. */
function readStoredRecord(value: unknown): OwnerRequest {
  const parsed = superadminOwnersDirectoryStoredRecordSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid local demonstration record.');
  const { bedCount, beds } = parsed.data;
  if (bedCount !== undefined && beds !== undefined && bedCount !== beds) throw new Error('Conflicting local owner request bed counts.');
  const count = bedCount ?? beds;
  if (count === undefined) throw new Error('Invalid local demonstration record.');
  return { ...parsed.data, bedCount: count };
}

function readStoredRows(value: unknown) {
  const parsed = superadminOwnersDirectoryStoredRowsSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid or duplicate local demonstration records.');
  return parsed.data;
}

function readStoredTarget(id: string): OwnerRequest | null {
  // Resolve against the validated collection, never the first duplicate ID.
  const row = readStoredRows(db.getAll<OwnerRequest>(STORAGE_KEYS.OWNER_REQUESTS)).find(record => record.id === id);
  return !row || row.isDeleted ? null : readStoredRecord(row);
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
    // Validate the existing collection before appending; this is not cross-tab atomicity.
    const existing = readStoredRows(db.getAll<OwnerRequest>(STORAGE_KEYS.OWNER_REQUESTS));
    existing.filter(row => !row.isDeleted).forEach(readStoredRecord);
    if (existing.some(row => row.id === req.id)) throw new Error('Duplicate local demonstration identity.');
    return db.insert(STORAGE_KEYS.OWNER_REQUESTS, req);
  },
  
  list() {
    assertOwnerRequestDemoStorageAvailable();
    return readStoredRows(db.getAll<OwnerRequest>(STORAGE_KEYS.OWNER_REQUESTS)).filter(r => !r.isDeleted).map(readStoredRecord)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  
  getById(id: string) {
    assertOwnerRequestDemoStorageAvailable();
    if (typeof id !== 'string' || !id.trim()) throw new Error('Invalid local request identity.');
    return readStoredTarget(id);
  },
  
  updateStatus(id: string, status: 'Approved' | 'Rejected' | 'Hold', reason?: string) {
    assertOwnerRequestDemoStorageAvailable();
    if (status !== 'Approved' && status !== 'Rejected' && status !== 'Hold') throw new Error('Invalid owner request status.');
    if (reason !== undefined && typeof reason !== 'string') throw new Error('Invalid owner request reason.');
    if (typeof id !== 'string' || !id.trim()) throw new Error('Invalid local request identity.');
    const current = readStoredTarget(id);
    if (!current) return null;
    const patch: Partial<OwnerRequest> = { status };
    if (reason) patch.message = reason; // Storing reject reason in message for now
    const updated = db.update<OwnerRequest>(STORAGE_KEYS.OWNER_REQUESTS, id, patch);
    return updated ? readStoredRecord(updated) : null;
  }
};

