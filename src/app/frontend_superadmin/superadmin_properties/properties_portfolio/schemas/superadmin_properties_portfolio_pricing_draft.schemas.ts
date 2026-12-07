import { z } from 'zod';

// Local draft shape from the existing PricingRule interface: months 1–12,
// percentage/fixed adjustment. No invented sign, magnitude or season-order rule.
export const superadminPropertiesPortfolioPricingDraftSchema = z.object({
  propertyId: z.string().refine(value => value.trim().length > 0),
  name: z.string().refine(value => value.trim().length > 0),
  startMonth: z.number().int().min(1).max(12),
  endMonth: z.number().int().min(1).max(12),
  adjustmentType: z.enum(['percentage', 'fixed']),
  adjustmentValue: z.number().finite(),
}).strict();
