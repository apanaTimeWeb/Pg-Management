/** Canonical frontend routes for existing sample and service-backed directory views; no verified staff HTTP endpoint. */
const page = '/frontend_owner/owner_staff/staff_directory';
export const OWNER_STAFF_DIRECTORY_ROUTES = { page, all: page, managers: page + '?view=managers', cooks: page + '?view=cooks', team: page + '?view=team', details: (id: string) => `${page}/${encodeURIComponent(id)}`, create: `${page}/create`,
  // Existing unresolved links: preserve exact destinations; do not activate aliases.
  legacyTeamCreate: '/owner/team/create',
  legacyTeamDetails: (id: string) => `/owner/team/${id}`,
  // Existing cross-role login handoffs, not verified routes.
  managerLogin: '/manager/login',
  staffLogin: '/staff/login',
} as const;

/** This legacy browser-store feature has no verified HTTP endpoints. */
export const OWNER_STAFF_DIRECTORY_API = {} as const;
