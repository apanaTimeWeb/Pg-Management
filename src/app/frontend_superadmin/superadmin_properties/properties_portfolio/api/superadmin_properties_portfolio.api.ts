import { superadminPropertiesPortfolioStoredRowSchema, superadminPropertiesPortfolioStoredRowsSchema, superadminPropertiesPortfolioStoredRecordSchema } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/schemas/superadmin_properties_portfolio_stored_record.schemas';

import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';
import { superadminPropertiesPortfolioPricingDraftSchema } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/schemas/superadmin_properties_portfolio_pricing_draft.schemas';

import type { PricingRule } from '@/lib/types/contract';

// Development/test compatibility only. No browser business storage in production or server rendering.
function assertPricingDemoStorageAvailable(): void {
  if ((process.env.NODE_ENV !== 'development' && process.env.NODE_ENV !== 'test') || typeof window === 'undefined') {
    throw new Error('Local demonstration storage is unavailable. A verified server service is required.');
  }
}

/** Validate local records before exposing them or selecting a mutation target. */
function readStoredRecord(value: unknown): PricingRule {
  const parsed = superadminPropertiesPortfolioStoredRecordSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid local demonstration record.');
  return parsed.data;
}

function readStoredRows(value: unknown) {
  const parsed = superadminPropertiesPortfolioStoredRowsSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid or duplicate local demonstration records.');
  return parsed.data;
}

function readStoredTarget(value: unknown, id: string): PricingRule | null {
  if (value === null) return null;
  const parsed = superadminPropertiesPortfolioStoredRowSchema.safeParse(value);
  if (!parsed.success || parsed.data.id !== id) throw new Error('Invalid local demonstration record identity.');
  return parsed.data.isDeleted ? null : readStoredRecord(parsed.data);
}

export const pricingApi = {
  listByProperty: (propertyId: string): PricingRule[] => {
    assertPricingDemoStorageAvailable();
    if (typeof propertyId !== 'string' || !propertyId.trim()) throw new Error('Invalid local property identity.');
    return readStoredRows(db.getAll<PricingRule>(STORAGE_KEYS.PRICING_RULES)).filter(r => !r.isDeleted).map(readStoredRecord).filter(r => r.propertyId === propertyId);
  },

  create: (data: Pick<PricingRule, 'propertyId' | 'name' | 'startMonth' | 'endMonth' | 'adjustmentType' | 'adjustmentValue'>, actorId: string): PricingRule => {
    assertPricingDemoStorageAvailable();
    const parsed = superadminPropertiesPortfolioPricingDraftSchema.safeParse(data);
    if (!parsed.success || typeof actorId !== 'string' || !actorId.trim()) throw new Error('Invalid local pricing rule.');
    const newRule: PricingRule = {
      ...parsed.data,
      id: createId('prc'),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: actorId,
      updatedBy: actorId,
      isDeleted: false
    };
    db.insert(STORAGE_KEYS.PRICING_RULES, newRule);
    return newRule;
  },

  delete: (id: string, actorId: string) => {
    assertPricingDemoStorageAvailable();
    if (typeof actorId !== 'string' || !actorId.trim()) throw new Error('Invalid local pricing actor.');
    if (typeof id !== 'string' || !id.trim()) throw new Error('Invalid local pricing identity.');
    const current = readStoredTarget(db.getById<PricingRule>(STORAGE_KEYS.PRICING_RULES, id), id);
    if (!current) throw new Error('Pricing rule not found.');
    const updated = db.update<PricingRule>(STORAGE_KEYS.PRICING_RULES, id, { 
      isDeleted: true,
      updatedAt: new Date().toISOString(),
      updatedBy: actorId
    });
    if (!updated) throw new Error('Pricing rule not found.');
  }
};
