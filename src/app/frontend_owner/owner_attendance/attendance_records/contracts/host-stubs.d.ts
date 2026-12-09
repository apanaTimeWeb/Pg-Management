/** Existing host import inventory; not a verified standalone ambient contract. */
export type OwnerAttendanceRecordsHostContracts = {
  team: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerTeam').teamApi;
  attendance: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerAttendance').attendanceApi;
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
  propertyContext: typeof import('@/app/frontend_owner/owner_components/OwnerPropertyContext').useOwnerPropertyContext;
  pagination: typeof import('@/components/ui/Pagination').Pagination;
  tableSync: typeof import('@/lib/hooks/useTableSync').useTableSync;
};
