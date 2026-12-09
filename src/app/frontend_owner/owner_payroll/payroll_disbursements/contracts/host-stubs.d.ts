/** Existing host import inventory; not a standalone ambient compilation guarantee. */
export type OwnerPayrollDisbursementsHostContracts = {
  session: typeof import('@/app/frontend_owner/owner_lib/owner_auth/OwnerSession').getSession;
  team: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerTeam').teamApi;
  payroll: typeof import('@/app/frontend_owner/owner_lib/owner_api/OwnerPayroll').payrollApi;
  storage: typeof import('@/lib/storage/db').db;
  createId: typeof import('@/lib/utils/id').createId;
  propertyContext: typeof import('@/app/frontend_owner/owner_components/OwnerPropertyContext').useOwnerPropertyContext;
  tableSync: typeof import('@/lib/hooks/useTableSync').useTableSync;
  pagination: typeof import('@/components/ui/Pagination').Pagination;
};
