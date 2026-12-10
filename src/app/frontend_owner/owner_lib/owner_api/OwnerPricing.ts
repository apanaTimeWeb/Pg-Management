// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerPropertiesDirectoryFilterPricingRules } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryFilterPricingRules';
import { OwnerPropertiesDirectoryCreateTransientPricingRule } from '@/app/frontend_owner/owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryCreateTransientPricingRule';

export const pricingApi = {
  listByProperty: (propertyId: string) => {
    return OwnerPropertiesDirectoryFilterPricingRules(db.getAll<any>(STORAGE_KEYS.PRICING_RULES), propertyId);
  },
  create: (rule: any, ownerId: string) => { return OwnerPropertiesDirectoryCreateTransientPricingRule(rule); },
  delete: (id: string, ownerId: string) => {}
};
