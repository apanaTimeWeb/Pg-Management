// RESPONSIBILITY: Verified superadmin_communication navigation contract; no invented API routes.
export const SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_communication",
  "screen": "/frontend_superadmin/superadmin_communication/communication_announcements"
} as const;
export const SUPERADMIN_COMMUNICATION_NAV_ROUTES = SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_API = {} as const;

// Existing source tabs are retained as local views pending standalone/contract qualification.
export const SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_VIEW_ROUTES = [
  {
    "tab": "announcements",
    "label": "Announcements",
    "href": "/frontend_superadmin/superadmin_communication/communication_announcements?view=workspace&tab=announcements"
  },
  {
    "tab": "templates",
    "label": "Notification templates",
    "href": "/frontend_superadmin/superadmin_communication/communication_announcements?view=workspace&tab=templates"
  },
  {
    "tab": "logs",
    "label": "Delivery logs",
    "href": "/frontend_superadmin/superadmin_communication/communication_announcements?view=workspace&tab=logs"
  },
  {
    "tab": "providers",
    "label": "Provider status",
    "href": "/frontend_superadmin/superadmin_communication/communication_announcements?view=workspace&tab=providers"
  }
] as const;
