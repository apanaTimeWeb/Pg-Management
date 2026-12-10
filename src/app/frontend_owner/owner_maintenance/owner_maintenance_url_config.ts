/** Domain routing only. Business route and API contracts remain in their leaves. */
export const OWNER_MAINTENANCE_ROUTES = {
  page: '/frontend_owner/owner_maintenance',
  management: '/frontend_owner/owner_maintenance/management',
  legacyManagement: '/owner/maintenance',
} as const;
