import { z } from 'zod';
import { superadminTicketsHelpdeskLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/schemas/superadmin_tickets_helpdesk_legacy_draft.schemas';

const requiredText = z.string().refine(value => value.trim().length > 0);
const dateText = z.string().refine(value => Number.isFinite(Date.parse(value)));

// Stored demonstration row envelope; deleted tombstones need not have active business fields.
// This is not a backend DTO or an authorization decision.
export const superadminTicketsHelpdeskStoredRowSchema = z.object({ id: requiredText, createdAt: dateText, updatedAt: dateText, isDeleted: z.boolean().optional() }).passthrough();
export const superadminTicketsHelpdeskStoredRowsSchema = z.array(superadminTicketsHelpdeskStoredRowSchema).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);
export const superadminTicketsHelpdeskStoredRecordSchema = superadminTicketsHelpdeskLegacyDraftSchema.extend({ id: requiredText, createdAt: dateText, updatedAt: dateText, createdBy: z.string().min(1), updatedBy: z.string().min(1), isDeleted: z.boolean(), ownerId: z.string().optional(), status: z.enum(['Open','In Progress','Resolved']) }).passthrough();
