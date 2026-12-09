/** Existing Team Directory, Details and Create host import inventory (S07F active demo owner check); not standalone ambient declarations. */
export type OwnerStaffDirectoryHostContracts = {
  team: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerTeam').teamApi;
  activeTeamOwner: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerTeam').getActiveTeamOwnerId;
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
  propertyContext: typeof import('@/app/frontend_owner/owner_components/OwnerPropertyContext').useOwnerPropertyContext;
  pagination: typeof import('@/components/ui/Pagination').Pagination;
  tableSync: typeof import('@/lib/hooks/useTableSync').useTableSync;
};
