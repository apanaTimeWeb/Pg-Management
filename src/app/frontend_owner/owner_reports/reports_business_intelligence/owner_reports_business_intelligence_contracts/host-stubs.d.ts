/** Existing verified import paths, no ambient alias overrides. Host adapters and standalone verification pending. */
export type OwnerReportsBusinessIntelligenceHostContracts = {
  propertyContext: typeof import('@/app/frontend_owner/owner_components/OwnerPropertyContext').useOwnerPropertyContext;
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
};
