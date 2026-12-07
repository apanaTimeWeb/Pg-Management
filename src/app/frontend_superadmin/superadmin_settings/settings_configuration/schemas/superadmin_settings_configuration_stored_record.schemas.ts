import { z } from 'zod';
import { superadminSettingsConfigurationLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/schemas/superadmin_settings_configuration_legacy_draft.schemas';

const requiredText = z.string().refine(value => value.trim().length > 0);
const dateText = z.string().refine(value => Number.isFinite(Date.parse(value)));

// Stored demonstration row envelope; deleted tombstones need not have active business fields.
// This is not a backend DTO or an authorization decision.
export const superadminSettingsConfigurationStoredRowSchema = z.object({ id: requiredText, createdAt: dateText, updatedAt: dateText, isDeleted: z.boolean().optional() }).passthrough();
export const superadminSettingsConfigurationStoredRowsSchema = z.array(superadminSettingsConfigurationStoredRowSchema).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);
export const superadminSettingsConfigurationStoredRecordSchema = superadminSettingsConfigurationLegacyDraftSchema.extend({ id: requiredText, createdAt: dateText, updatedAt: dateText, createdBy: z.string().min(1), updatedBy: z.string().min(1), isDeleted: z.boolean() }).passthrough();
