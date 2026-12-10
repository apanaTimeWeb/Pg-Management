import { OWNER_AUDIT_LOGS_URLS } from './audit_logs/owner_audit_logs_url_config';

/** Domain route composition only; Audit Logs owns the existing sample viewer. */
export const OWNER_AUDIT_ROUTES = {
  page: OWNER_AUDIT_LOGS_URLS.domain,
  logs: OWNER_AUDIT_LOGS_URLS.page,
  legacy: OWNER_AUDIT_LOGS_URLS.legacy,
} as const;
