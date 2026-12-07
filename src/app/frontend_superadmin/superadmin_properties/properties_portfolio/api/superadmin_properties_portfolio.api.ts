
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

export const pricingApi = {
  listByProperty: (propertyId: string): PricingRule[] => {
    assertPricingDemoStorageAvailable();
    return db.getAll<PricingRule>(STORAGE_KEYS.PRICING_RULES).filter(r => r.propertyId === propertyId && !r?.isDeleted);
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
    const current = db.getById<PricingRule>(STORAGE_KEYS.PRICING_RULES, id);
    if (!current || current.isDeleted) throw new Error('Pricing rule not found.');
    const updated = db.update<PricingRule>(STORAGE_KEYS.PRICING_RULES, id, { 
      isDeleted: true,
      updatedAt: new Date().toISOString(),
      updatedBy: actorId
    });
    if (!updated) throw new Error('Pricing rule not found.');
  }
};
