// RESPONSIBILITY: Legacy role-level route identifiers preserved for compatibility. Feature configs are authoritative.
export const SUPERADMIN_URLS = {
  DASHBOARD: '/frontend_superadmin/superadmin_dashboard',
  ANALYTICS: '/frontend_superadmin/superadmin_analytics',
  AUDIT_LOGS: '/frontend_superadmin/superadmin_audit',
  CREATE_OWNER: '/frontend_superadmin/superadmin_owners?tab=create',
  FEATURE_FLAGS: '/frontend_superadmin/superadmin_feature_flags',
  OWNER_REQUESTS: '/frontend_superadmin/superadmin_owners?tab=pending',
  OWNERS: '/frontend_superadmin/superadmin_owners',
  PLANS: '/frontend_superadmin/superadmin_plans',
  SETTINGS: '/frontend_superadmin/superadmin_settings',
  TICKETS: '/frontend_superadmin/superadmin_tickets',
  LOGIN: '/frontend_superadmin/superadmin_login',
  // Legacy prefix retained from base source; no verified backend endpoint asserted.
  API_BASE: '/api/v1/superadmin',
} as const;
