// RESPONSIBILITY: Verified superadmin_audit navigation contract; no invented API routes.
export const SUPERADMIN_AUDIT_LOGS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_audit",
  "screen": "/frontend_superadmin/superadmin_audit/audit_logs"
} as const;
export const SUPERADMIN_AUDIT_LOGS_NAV_ROUTES = SUPERADMIN_AUDIT_LOGS_ROUTES;
export const SUPERADMIN_AUDIT_LOGS_URL = SUPERADMIN_AUDIT_LOGS_ROUTES.root;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_AUDIT_LOGS_API = {} as const;

// Existing source tabs are retained as local views pending standalone/contract qualification.
export const SUPERADMIN_AUDIT_LOGS_VIEW_ROUTES = [
  {
    "tab": "auditLogs",
    "label": "Audit logs",
    "href": "/frontend_superadmin/superadmin_audit/audit_logs?view=workspace&tab=auditLogs"
  },
  {
    "tab": "loginActivity",
    "label": "Login activity",
    "href": "/frontend_superadmin/superadmin_audit/audit_logs?view=workspace&tab=loginActivity"
  },
  {
    "tab": "activeSessions",
    "label": "Active sessions",
    "href": "/frontend_superadmin/superadmin_audit/audit_logs?view=workspace&tab=activeSessions"
  },
  {
    "tab": "securityAlerts",
    "label": "Security alerts",
    "href": "/frontend_superadmin/superadmin_audit/audit_logs?view=workspace&tab=securityAlerts"
  }
] as const;
