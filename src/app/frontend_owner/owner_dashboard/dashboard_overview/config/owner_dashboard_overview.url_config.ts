// Existing Owner navigation destinations; no new protected route or HTTP endpoint.
export const OWNER_DASHBOARD_OVERVIEW_ROUTES = {
  executive: '/frontend_owner/dashboard',
  operational: '/frontend_owner/owner_dashboard',
  createProperty: '/frontend_owner/owner_properties/owner_create',
  complaints: '/frontend_owner/complaints_maintenance/complaints',
  dues: '/frontend_owner/fees_payments/dues',
  availableBeds: '/frontend_owner/rooms_beds/available',
  students: '/frontend_owner/students/all',
  rent: '/frontend_owner/fees_payments/rent',
  notices: '/frontend_owner/notices',
  reports: '/frontend_owner/reports',
  accountsReports: '/frontend_owner/accounts/reports',
} as const;
