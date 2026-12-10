/** Canonical first-login composition and unchanged existing entry/redirect targets. */
export const OWNER_AUTH_FIRST_LOGIN_ROUTES = {
  page: '/frontend_owner/owner_auth/auth_first_login',
  legacyPage: '/frontend_owner/owner_first_login',
  legacyRole: '/owner/first-login',
  dashboard: '/frontend_owner/owner_dashboard',
} as const;

/** Existing declared role URL; no alias is activated here. */
export const OWNER_FIRST_LOGIN_URL = OWNER_AUTH_FIRST_LOGIN_ROUTES.legacyRole;
