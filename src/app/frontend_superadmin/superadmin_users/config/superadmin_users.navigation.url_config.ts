// RESPONSIBILITY: Verified existing navigation destinations for this domain.
export const SUPERADMIN_USERS_NAV_ROUTES = {
  "root": "/frontend_superadmin/superadmin_users",
  "students": "/frontend_superadmin/superadmin_users?tab=students",
  "managers": "/frontend_superadmin/superadmin_users?tab=managers",
  "cooks": "/frontend_superadmin/superadmin_users?tab=cooks",
  "pending": "/frontend_superadmin/superadmin_users?tab=pending",
  "suspended": "/frontend_superadmin/superadmin_users?tab=suspended"
} as const;
