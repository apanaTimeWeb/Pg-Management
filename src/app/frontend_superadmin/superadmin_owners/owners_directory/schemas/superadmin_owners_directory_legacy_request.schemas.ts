import { z } from 'zod';

// Existing public request form required fields and number input constraints.
// Preserve the submitted strings; no plan, phone, GST or server lifecycle policy is invented.
const requiredText = z.string().refine(value => value.trim().length > 0);

export const superadminOwnersDirectoryLegacyRequestSchema = z.object({
  name: requiredText,
  businessName: requiredText,
  email: z.string().email(),
  phone: requiredText,
  city: requiredText,
  pgCount: z.number().int().min(1),
  bedCount: z.number().int().min(1),
  planId: z.string().optional(),
  gst: z.string().optional(),
  message: z.string().optional(),
});
