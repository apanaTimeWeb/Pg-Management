/** Canonical frontend routes only. External API endpoints are not verified. */
export const OWNER_AUDIT_LOGS_URLS = {
  domain: '/frontend_owner/owner_audit',
  page: '/frontend_owner/owner_audit/audit_logs',
  legacy: '/frontend_owner/activity_audit',
} as const;

/** Existing sample screen has no verified external API endpoint. */
export const OWNER_AUDIT_LOGS_API = {} as const;
