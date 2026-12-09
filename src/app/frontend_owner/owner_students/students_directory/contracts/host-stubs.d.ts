/** Existing host import inventory; isolation/standalone compile not verified. */
export type OwnerStudentsDirectoryHostContracts = {
  students: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerStudents').studentsApi;
  properties: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerProperties').propertiesApi;
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
  propertyContext: typeof import('@/app/frontend_owner/owner_components/OwnerPropertyContext').useOwnerPropertyContext;
};
