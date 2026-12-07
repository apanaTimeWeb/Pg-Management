import { z } from 'zod';
// Existing local settings shape; no server policy or phone-format assumption.
export const superadminSettingsConfigurationLegacyDraftSchema = z.object({otpEnabled:z.boolean(),defaultNightEntryTime:z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/),defaultNoticeDays:z.number().int().nonnegative(),supportPhone:z.string(),maintenanceMode:z.boolean(),whatsappEnabled:z.boolean()});
