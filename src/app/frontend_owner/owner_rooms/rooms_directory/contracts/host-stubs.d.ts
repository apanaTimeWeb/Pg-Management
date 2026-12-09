/** Verified host import inventory; standalone execution remains unverified. */
export type OwnerRoomsDirectoryHostContracts = {
  rooms: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerRooms').roomsApi;
  beds: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerBeds').bedsApi;
  properties: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerProperties').propertiesApi;
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
  propertyContext: typeof import('@/app/frontend_owner/owner_components/OwnerPropertyContext').useOwnerPropertyContext;
};
