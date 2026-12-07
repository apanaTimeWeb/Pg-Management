// RESPONSIBILITY: Verified superadmin_users navigation contract; no invented API routes.
export const SUPERADMIN_USERS_DIRECTORY_ROUTES = {
  "root": "/frontend_superadmin/superadmin_users",
  "screen": "/frontend_superadmin/superadmin_users/users_directory",
  "students": "/frontend_superadmin/superadmin_users?tab=students",
  "managers": "/frontend_superadmin/superadmin_users?tab=managers",
  "cooks": "/frontend_superadmin/superadmin_users?tab=cooks",
  "pending": "/frontend_superadmin/superadmin_users?tab=pending",
  "suspended": "/frontend_superadmin/superadmin_users?tab=suspended"
} as const;
export const SUPERADMIN_USERS_NAV_ROUTES = SUPERADMIN_USERS_DIRECTORY_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_USERS_DIRECTORY_API = {} as const;

// Role and status filters on a single identity lifecycle, not independent modules.
export const SUPERADMIN_USERS_DIRECTORY_VIEW_ROUTES = [
  {
    "tab": "all",
    "label": "All users",
    "href": "/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=all"
  },
  {
    "tab": "students",
    "label": "Students",
    "href": "/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=students"
  },
  {
    "tab": "managers",
    "label": "Managers",
    "href": "/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=managers"
  },
  {
    "tab": "cooks",
    "label": "Cooks",
    "href": "/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=cooks"
  },
  {
    "tab": "pending",
    "label": "Pending verification",
    "href": "/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=pending"
  },
  {
    "tab": "suspended",
    "label": "Suspended users",
    "href": "/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=suspended"
  }
] as const;
