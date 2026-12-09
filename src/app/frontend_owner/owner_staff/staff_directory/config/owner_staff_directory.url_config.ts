/** Canonical frontend routes for the existing demo directory; no verified staff HTTP endpoint. */
const page = '/frontend_owner/owner_staff/staff_directory';
export const OWNER_STAFF_DIRECTORY_ROUTES = { page, all: page, managers: page + '?view=managers', cooks: page + '?view=cooks' } as const;
