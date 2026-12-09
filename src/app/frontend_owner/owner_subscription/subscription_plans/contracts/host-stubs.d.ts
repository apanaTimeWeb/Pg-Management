/** Existing dependency inventory; not a verified standalone ambient contract. */
export type OwnerSubscriptionPlansHostContracts = {
  team: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerTeam').teamApi;
  properties: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerProperties').propertiesApi;
  owners: typeof import('@/app/frontend_owner/owner_lib/owner_api/owners').ownersApi;
  students: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerStudents').studentsApi;
  plans: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerPlans').plansApi;
  auth: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerAuth').authApi;
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
};
