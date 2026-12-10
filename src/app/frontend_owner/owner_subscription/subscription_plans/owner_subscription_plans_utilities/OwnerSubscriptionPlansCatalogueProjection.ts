/** Existing Owner catalogue projection; keep the loose stored-record contract and truthy feature fallback. */
export function OwnerSubscriptionPlansCatalogueProjection(plans: any[]) {
    return plans.map(p => ({
      ...p,
      features: p.features || []
    }));
}
