// RESPONSIBILITY: Verified superadmin_master_data navigation contract; no invented API routes.
export const SUPERADMIN_MASTER_DATA_CATALOG_ROUTES = {
  "root": "/frontend_superadmin/superadmin_master_data",
  "screen": "/frontend_superadmin/superadmin_master_data/master_data_catalog",
  "roomTypes": "/frontend_superadmin/superadmin_master_data?tab=roomTypes",
  "bedTypes": "/frontend_superadmin/superadmin_master_data?tab=bedTypes",
  "facilities": "/frontend_superadmin/superadmin_master_data?tab=facilities"
} as const;
export const SUPERADMIN_MASTER_DATA_NAV_ROUTES = SUPERADMIN_MASTER_DATA_CATALOG_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_MASTER_DATA_CATALOG_API = {} as const;
