import { z } from 'zod';
import { superadminPlansSubscriptionsLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/schemas/superadmin_plans_subscriptions_legacy_draft.schemas';

const requiredText = z.string().refine(value => value.trim().length > 0);
const dateText = z.string().refine(value => Number.isFinite(Date.parse(value)));

// Stored demonstration row envelope; deleted tombstones need not have active business fields.
// This is not a backend DTO or an authorization decision.
export const superadminPlansSubscriptionsStoredRowSchema = z.object({ id: requiredText, createdAt: dateText, updatedAt: dateText, isDeleted: z.boolean().optional() }).passthrough();
export const superadminPlansSubscriptionsStoredRowsSchema = z.array(superadminPlansSubscriptionsStoredRowSchema).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);
export const superadminPlansSubscriptionsStoredRecordSchema = superadminPlansSubscriptionsLegacyDraftSchema.extend({ id: requiredText, createdAt: dateText, updatedAt: dateText, createdBy: z.string().min(1), updatedBy: z.string().min(1), isDeleted: z.boolean(), name: requiredText, features: z.array(z.string()) }).passthrough();
