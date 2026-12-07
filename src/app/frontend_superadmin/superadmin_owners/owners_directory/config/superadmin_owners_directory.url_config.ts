// RESPONSIBILITY: Verified superadmin_owners navigation contract; no invented API routes.
export const SUPERADMIN_OWNERS_DIRECTORY_ROUTES = {
  "root": "/frontend_superadmin/superadmin_owners",
  "screen": "/frontend_superadmin/superadmin_owners/owners_directory",
  "pending": "/frontend_superadmin/superadmin_owners?tab=pending",
  "create": "/frontend_superadmin/superadmin_owners?tab=create",
  "permissions": "/frontend_superadmin/superadmin_owners?tab=permissions"
} as const;
export const SUPERADMIN_OWNERS_NAV_ROUTES = SUPERADMIN_OWNERS_DIRECTORY_ROUTES;
export const SUPERADMIN_OWNERS_URL = SUPERADMIN_OWNERS_DIRECTORY_ROUTES.root;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_OWNERS_DIRECTORY_API = {} as const;

// Existing source tabs remain local views until standalone/contract qualification.
export const SUPERADMIN_OWNERS_DIRECTORY_VIEW_ROUTES = [
  {
    "tab": "all",
    "label": "All owners",
    "href": "/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=all"
  },
  {
    "tab": "pending",
    "label": "Approval queue",
    "href": "/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=pending"
  },
  {
    "tab": "create",
    "label": "Provision administrator",
    "href": "/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=create"
  },
  {
    "tab": "permissions",
    "label": "Permissions",
    "href": "/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=permissions"
  }
] as const;
