/** Existing transient pricing result; no storage, actor attribution or validation. */
export function OwnerPropertiesDirectoryCreateTransientPricingRule(rule: any) {
  return { ...rule, id: Date.now().toString() };
}
