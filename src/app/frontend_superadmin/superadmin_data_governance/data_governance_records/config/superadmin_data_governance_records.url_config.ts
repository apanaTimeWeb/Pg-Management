// RESPONSIBILITY: Verified superadmin_data_governance navigation contract; no invented API routes.
export const SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_data_governance",
  "screen": "/frontend_superadmin/superadmin_data_governance/data_governance_records"
} as const;
export const SUPERADMIN_DATA_MANAGEMENT_NAV_ROUTES = SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_DATA_GOVERNANCE_RECORDS_API = {} as const;

// Existing local views and compatibility selectors; extracted workflows remain separate route owners.
export const SUPERADMIN_DATA_GOVERNANCE_RECORDS_LOCAL_TABS = ["import","export"] as const;
export const SUPERADMIN_DATA_GOVERNANCE_RECORDS_SOURCE_TABS = [...SUPERADMIN_DATA_GOVERNANCE_RECORDS_LOCAL_TABS, ...["duplicates"]] as const;
