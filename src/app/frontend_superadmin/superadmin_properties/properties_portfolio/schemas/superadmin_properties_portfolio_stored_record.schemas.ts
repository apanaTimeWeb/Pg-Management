import { z } from 'zod';
import { superadminPropertiesPortfolioPricingDraftSchema } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/schemas/superadmin_properties_portfolio_pricing_draft.schemas';

const requiredText = z.string().refine(value => value.trim().length > 0);
const dateText = z.string().refine(value => Number.isFinite(Date.parse(value)));

// Stored demonstration row envelope; deleted tombstones need not have active business fields.
// This is not a backend DTO or an authorization decision.
export const superadminPropertiesPortfolioStoredRowSchema = z.object({ id: requiredText, createdAt: dateText, updatedAt: dateText, isDeleted: z.boolean().optional() }).passthrough();
export const superadminPropertiesPortfolioStoredRowsSchema = z.array(superadminPropertiesPortfolioStoredRowSchema).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);
export const superadminPropertiesPortfolioStoredRecordSchema = superadminPropertiesPortfolioPricingDraftSchema.extend({ id: requiredText, createdAt: dateText, updatedAt: dateText, createdBy: z.string().optional(), updatedBy: z.string().optional(), isDeleted: z.boolean().optional() }).passthrough();
