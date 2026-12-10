/** Existing Owner seasonal pricing selection; no deletion/status filter or sorting. */
export function OwnerPropertiesDirectoryFilterPricingRules(rules: any[], propertyId: string) {
  return rules.filter((r: any) => r.propertyId === propertyId);
}
