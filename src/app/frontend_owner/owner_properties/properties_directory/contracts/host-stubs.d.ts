/** Verified host import inventory; standalone execution remains unverified. */
export type OwnerPropertiesDirectoryHostContracts = {
  properties: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerProperties').propertiesApi;
  dashboard: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerDashboard').dashboardApi;
  pricing: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerPricing').pricingApi;
  team: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerTeam').teamApi;
  owners: typeof import('@/app/frontend_owner/owner_lib/owner_api/owners').ownersApi;
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
  propertyContext: typeof import('@/app/frontend_owner/owner_components/OwnerPropertyContext').useOwnerPropertyContext;
};
