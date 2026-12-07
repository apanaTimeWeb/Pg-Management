// RESPONSIBILITY: Verified superadmin_communication navigation contract; no invented API routes.
export const SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_communication",
  "screen": "/frontend_superadmin/superadmin_communication/communication_announcements"
} as const;
export const SUPERADMIN_COMMUNICATION_NAV_ROUTES = SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_API = {} as const;
