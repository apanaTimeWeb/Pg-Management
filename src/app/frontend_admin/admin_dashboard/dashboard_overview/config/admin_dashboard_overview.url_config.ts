/** Planned B04 route destinations only. None is enabled by B007. */
export const ADMIN_DASHBOARD_OVERVIEW_ROUTES = {
  overview: '/frontend_admin/admin_dashboard/dashboard_overview',
  newAdmission: '/frontend_admin/admin_students/students_admissions?status=pending',
  collectRent: '/frontend_admin/admin_finance/finance_billing?view=rent',
  complaints: '/frontend_admin/admin_maintenance/maintenance_complaints',
  dues: '/frontend_admin/admin_finance/finance_billing?view=dues',
  noticePeriod: '/frontend_admin/admin_students/students_directory?status=on_notice',
  auditLogs: '/frontend_admin/admin_reports/reports_audit_logs',
  availableBeds: '/frontend_admin/admin_accommodation/accommodation_beds?status=available',
  addStudent: '/frontend_admin/admin_students/students_directory',
  notices: '/frontend_admin/admin_communication/communication_notices',
  reports: '/frontend_admin/admin_reports/reports_analytics',
  // Legacy Tax & Compliance action points at accounts/reports; preserve that intent until product confirms correction.
  legacyTaxAction: '/frontend_admin/admin_finance/finance_accounting?view=reports',
  createProperty: '/frontend_admin/admin_accommodation/accommodation_properties/create',
} as const;
/** Source IDs 064/202: /owner/dashboard and /api/v1/owner are legacy route/prefix, not verified API. */
export const ADMIN_DASHBOARD_OVERVIEW_API = { overview: null, status: 'CONTRACT_MISSING' } as const;
