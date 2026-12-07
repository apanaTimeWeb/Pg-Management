
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';

import type { PricingRule } from '@/lib/types/contract';

export const pricingApi = {
  listByProperty: (propertyId: string): PricingRule[] => {
    return db.getAll<PricingRule>(STORAGE_KEYS.PRICING_RULES).filter(r => r.propertyId === propertyId && !r?.isDeleted);
  },

  create: (data: Pick<PricingRule, 'propertyId' | 'name' | 'startMonth' | 'endMonth' | 'adjustmentType' | 'adjustmentValue'>, actorId: string): PricingRule => {
    const newRule: PricingRule = {
      ...data,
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
    db.update<PricingRule>(STORAGE_KEYS.PRICING_RULES, id, { 
      isDeleted: true,
      updatedAt: new Date().toISOString(),
      updatedBy: actorId
    });
  }
};
