import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';
import { superadminAuditLogsLegacyWriteSchema } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/schemas/superadmin_audit_logs_legacy_write.schemas';

import type { BaseEntity, Role } from '@/lib/types/models';
export interface AuditLog extends BaseEntity {
  [key: string]: unknown;
  actorId: string;
  actorRole: Role;
  action: string;
  entity: string;
  entityId: string;
  meta?: unknown;
}

// Development/test compatibility only. No browser business storage in production or server rendering.
function assertAuditDemoStorageAvailable(): void {
  if ((process.env.NODE_ENV !== 'development' && process.env.NODE_ENV !== 'test') || typeof window === 'undefined') {
    throw new Error('Local demonstration storage is unavailable. A verified server service is required.');
  }
}

// Mixed legacy audit producers do not share an authoritative event DTO.
// Validate only the common stored envelope, preserving historical event fields.
function readAuditRows(): AuditLog[] {
  const rows = db.getAll<AuditLog>(STORAGE_KEYS.AUDIT_LOGS);
  if (!Array.isArray(rows) || rows.some(row => !row || typeof row !== 'object' || typeof row.id !== 'string' || !row.id.trim() || typeof row.createdAt !== 'string' || !Number.isFinite(Date.parse(row.createdAt)) || typeof row.updatedAt !== 'string' || !Number.isFinite(Date.parse(row.updatedAt)) || (row.isDeleted !== undefined && typeof row.isDeleted !== 'boolean')) || new Set(rows.map(row => row.id)).size !== rows.length) {
    throw new Error('Invalid or duplicate local audit records.');
  }
  return rows;
}

export const auditApi = {
  write(input: Pick<AuditLog, 'actorId' | 'actorRole' | 'action' | 'entity' | 'entityId' | 'meta'>) {
    assertAuditDemoStorageAvailable();
    const parsed = superadminAuditLogsLegacyWriteSchema.safeParse(input);
    if (!parsed.success) throw new Error('Invalid local audit record.');
    const params = parsed.data;
    // Local demonstration audit only. Never accept caller-supplied record identity or lifecycle fields.
    const log: AuditLog = {
      id: createId('log'),
      actorId: params.actorId,
      actorRole: params.actorRole,
      action: params.action,
      entity: params.entity,
      entityId: params.entityId,
      meta: params.meta,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: params.actorId,
      updatedBy: params.actorId,
      isDeleted: false
    };
    if (readAuditRows().some(row => row.id === log.id)) throw new Error('Duplicate local audit identity.');
    return db.insert(STORAGE_KEYS.AUDIT_LOGS, log);
  },
  
  getAll() {
    assertAuditDemoStorageAvailable();
    return readAuditRows().filter(record => !record.isDeleted);
  }
};
