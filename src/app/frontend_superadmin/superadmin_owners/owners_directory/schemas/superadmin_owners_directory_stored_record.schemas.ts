import { z } from 'zod';
import { superadminOwnersDirectoryLegacyRequestSchema } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/schemas/superadmin_owners_directory_legacy_request.schemas';

const requiredText = z.string().refine(value => value.trim().length > 0);
const dateText = z.string().refine(value => Number.isFinite(Date.parse(value)));

// Stored demonstration row envelope; deleted tombstones need not have active business fields.
// This is not a backend DTO or an authorization decision.
export const superadminOwnersDirectoryStoredRowSchema = z.object({ id: requiredText, createdAt: dateText, updatedAt: dateText, isDeleted: z.boolean().optional() }).passthrough();
export const superadminOwnersDirectoryStoredRowsSchema = z.array(superadminOwnersDirectoryStoredRowSchema).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);
export const superadminOwnersDirectoryStoredRecordSchema = superadminOwnersDirectoryLegacyRequestSchema.extend({ id: requiredText, createdAt: dateText, updatedAt: dateText, createdBy: z.string().optional(), updatedBy: z.string().optional(), isDeleted: z.boolean().optional(), bedCount: z.number().int().min(1).optional(), beds: z.number().int().min(1).optional(), status: z.enum(['Pending','Approved','Rejected','Hold']) }).passthrough();
