/** Existing Team Directory and Details host import inventory (including teamApi.getTeamMemberById and property context); not verified standalone ambient declarations. */
export type OwnerStaffDirectoryHostContracts = {
  team: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerTeam').teamApi;
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
  propertyContext: typeof import('@/app/frontend_owner/owner_components/OwnerPropertyContext').useOwnerPropertyContext;
  urls: typeof import('@/app/frontend_owner/owner_url_config').OWNER_URLS;
  pagination: typeof import('@/components/ui/Pagination').Pagination;
  tableSync: typeof import('@/lib/hooks/useTableSync').useTableSync;
};
