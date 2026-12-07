// RESPONSIBILITY: Verified superadmin_login navigation contract; no invented API routes.
export const SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES = {
  "root": "/frontend_superadmin/superadmin_login",
  "screen": "/frontend_superadmin/superadmin_login/login_authentication"
} as const;
export const SUPERADMIN_LOGIN_NAV_ROUTES = SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES;
export const SUPERADMIN_LOGIN_URL = SUPERADMIN_LOGIN_AUTHENTICATION_ROUTES.root;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_LOGIN_AUTHENTICATION_API = {} as const;
