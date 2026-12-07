// RESPONSIBILITY: Verified superadmin_backups navigation contract; no invented API routes.
export const SUPERADMIN_BACKUPS_RECOVERY_ROUTES = {
  "root": "/frontend_superadmin/superadmin_backups",
  "screen": "/frontend_superadmin/superadmin_backups/backups_recovery"
} as const;
export const SUPERADMIN_BACKUPS_NAV_ROUTES = SUPERADMIN_BACKUPS_RECOVERY_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_BACKUPS_RECOVERY_API = {} as const;
