import { z } from 'zod';
// Source edit form: price min 0, property/bed/staff limits min 1; integer inputs.
export const superadminPlansSubscriptionsLegacyDraftSchema = z.object({price:z.number().int().nonnegative(),maxProperties:z.number().int().min(1),maxBeds:z.number().int().min(1),maxStaff:z.number().int().min(1)});
