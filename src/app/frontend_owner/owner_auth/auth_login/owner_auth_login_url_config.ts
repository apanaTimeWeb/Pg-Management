/** Existing physical entry, canonical composition and unchanged historical redirect targets. */
export const OWNER_AUTH_LOGIN_ROUTES = {
  page: '/frontend_owner/owner_auth/auth_login',
  legacyPage: '/frontend_owner/owner_login',
  legacyRole: '/owner/login',
  firstLogin: '/owner/first-login',
  dashboard: '/owner/dashboard',
} as const;

/** Existing declared role URL; no new alias is activated in this batch. */
export const OWNER_LOGIN_URL = OWNER_AUTH_LOGIN_ROUTES.legacyRole;
