// RESPONSIBILITY: Verified superadmin_backups navigation contract; no invented API routes.
export const SUPERADMIN_BACKUPS_RECOVERY_ROUTES = {
  "root": "/frontend_superadmin/superadmin_backups",
  "screen": "/frontend_superadmin/superadmin_backups/backups_recovery"
} as const;
export const SUPERADMIN_BACKUPS_NAV_ROUTES = SUPERADMIN_BACKUPS_RECOVERY_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_BACKUPS_RECOVERY_API = {} as const;

// Existing source tabs are retained as local views pending standalone/contract qualification.
export const SUPERADMIN_BACKUPS_RECOVERY_VIEW_ROUTES = [
  {
    "tab": "database",
    "label": "Database backup",
    "href": "/frontend_superadmin/superadmin_backups/backups_recovery?view=workspace&tab=database"
  },
  {
    "tab": "files",
    "label": "File backup",
    "href": "/frontend_superadmin/superadmin_backups/backups_recovery?view=workspace&tab=files"
  },
  {
    "tab": "scheduled",
    "label": "Scheduled backup",
    "href": "/frontend_superadmin/superadmin_backups/backups_recovery?view=workspace&tab=scheduled"
  },
  {
    "tab": "history",
    "label": "History",
    "href": "/frontend_superadmin/superadmin_backups/backups_recovery?view=workspace&tab=history"
  },
  {
    "tab": "restore",
    "label": "Restore",
    "href": "/frontend_superadmin/superadmin_backups/backups_recovery?view=workspace&tab=restore"
  }
] as const;
