import { superadminPlansSubscriptionsStoredRowSchema, superadminPlansSubscriptionsStoredRowsSchema, superadminPlansSubscriptionsStoredRecordSchema } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/schemas/superadmin_plans_subscriptions_stored_record.schemas';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';
import { superadminPlansSubscriptionsLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/schemas/superadmin_plans_subscriptions_legacy_draft.schemas';

export interface Plan {
  id: string;
  name: string;
  price: number;
  maxProperties: number;
  maxBeds: number;
  maxStaff: number;
  features: string[];
  [key: string]: unknown;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
}

const baseFields = { createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: 'system', updatedBy: 'system', isDeleted: false };
const SEEDED_PLANS: Plan[] = [
  { id: 'basic', name: 'Basic', price: 999, maxProperties: 1, maxBeds: 50, maxStaff: 2, features: ['student_portal', 'mess_basic'], ...baseFields },
  { id: 'gold', name: 'Gold', price: 2999, maxProperties: 3, maxBeds: 200, maxStaff: 10, features: ['student_portal', 'mess_basic', 'whatsapp_alerts'], ...baseFields },
  { id: 'platinum', name: 'Platinum', price: 5999, maxProperties: 999, maxBeds: 9999, maxStaff: 999, features: ['student_portal', 'mess_basic', 'whatsapp_alerts', 'custom_domain'], ...baseFields }
];

export class SuperadminPlansLocalAuditWriteError extends Error {
  constructor() {
    super('Local plan was updated, but the demonstration audit entry could not be recorded.');
    this.name = 'SuperadminPlansLocalAuditWriteError';
  }
}

// Development/test compatibility only. No browser business storage in production or server rendering.
function assertPlanDemoStorageAvailable(): void {
  if ((process.env.NODE_ENV !== 'development' && process.env.NODE_ENV !== 'test') || typeof window === 'undefined') {
    throw new Error('Local demonstration storage is unavailable. A verified server service is required.');
  }
}

/** Validate local records before exposing them or selecting a mutation target. */
function readStoredRecord(value: unknown): Plan {
  const parsed = superadminPlansSubscriptionsStoredRecordSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid local demonstration record.');
  return parsed.data;
}

function readStoredRows(value: unknown) {
  const parsed = superadminPlansSubscriptionsStoredRowsSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid or duplicate local demonstration records.');
  return parsed.data;
}

function readStoredTarget(value: unknown, id: string): Plan | null {
  if (value === null) return null;
  const parsed = superadminPlansSubscriptionsStoredRowSchema.safeParse(value);
  if (!parsed.success || parsed.data.id !== id) throw new Error('Invalid local demonstration record identity.');
  return parsed.data.isDeleted ? null : readStoredRecord(parsed.data);
}

export const plansApi = {
  listPlans(): Plan[] {
    assertPlanDemoStorageAvailable();
    const records = readStoredRows(db.getAll<Plan>(STORAGE_KEYS.PLANS));
    if (records.length === 0) {
      // Seed them
      const timestamp = new Date().toISOString();
      const seeds = SEEDED_PLANS.map(p => ({ ...p, features: [...p.features], createdAt: timestamp, updatedAt: timestamp }));
      // Return the same records that are persisted, not stale module-initialization snapshots.
      return seeds.map(p => db.insert(STORAGE_KEYS.PLANS, p));
    }
    return records.filter(record => !record.isDeleted).map(readStoredRecord);
  },
  
  updatePlan(id: string, data: Partial<Plan>) {
    assertPlanDemoStorageAvailable();
    // Only the existing editable price/limit fields may cross this demonstration boundary.
    const parsed = superadminPlansSubscriptionsLegacyDraftSchema.partial().strict().safeParse(data);
    if (!parsed.success || Object.keys(parsed.data).length === 0 || Object.values(parsed.data).some(value => value === undefined)) throw new Error('Invalid local plan update.');
    if (typeof id !== 'string' || !id.trim()) throw new Error('Invalid local plan identity.');
    const current = readStoredTarget(db.getById<Plan>(STORAGE_KEYS.PLANS, id), id);
    if (!current) throw new Error('Plan not found.');
    const updated = db.update<Plan>(STORAGE_KEYS.PLANS, id, parsed.data);
    if (!updated) throw new Error('Plan not found.');
    
    // Separate storage keys are not transactional. Report partial persistence explicitly.
    try {
      db.insert(STORAGE_KEYS.AUDIT_LOGS, {
      id: createId('aud'),
      action: 'PLAN_UPDATED',
      actorId: 'superadmin',
      targetId: id,
      details: `Updated plan limits/pricing for ${id}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'superadmin',
      updatedBy: 'superadmin',
      isDeleted: false
    });
    } catch {
      throw new SuperadminPlansLocalAuditWriteError();
    }
  }
};
