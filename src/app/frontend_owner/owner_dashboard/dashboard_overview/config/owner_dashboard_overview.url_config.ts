import { OWNER_AUDIT_LOGS_URLS } from '@/app/frontend_owner/owner_audit/audit_logs/owner_audit_logs_url_config';
import { OWNER_REPORTS_ROUTES } from '@/app/frontend_owner/owner_reports/owner_reports_url_config';
import { OWNER_NOTICES_ROUTES } from '@/app/frontend_owner/owner_notices/owner_notices_url_config';
import { OWNER_COMPLAINTS_TICKETS_ROUTES } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_url_config';

// Existing Owner navigation destinations; no new protected route or HTTP endpoint.
export const OWNER_DASHBOARD_OVERVIEW_ROUTES = {
  executive: '/frontend_owner/dashboard',
  operational: '/frontend_owner/owner_dashboard',
  createProperty: '/frontend_owner/owner_properties/owner_create',
  complaints: OWNER_COMPLAINTS_TICKETS_ROUTES.complaints,
  dues: '/frontend_owner/fees_payments/dues',
  availableBeds: '/frontend_owner/rooms_beds/available',
  students: '/frontend_owner/students/all',
  rent: '/frontend_owner/fees_payments/rent',
  notices: OWNER_NOTICES_ROUTES.sample,
  reports: OWNER_REPORTS_ROUTES.analytics,
  auditLogs: OWNER_AUDIT_LOGS_URLS.page,
  accountsReports: '/frontend_owner/accounts/reports',
} as const;
