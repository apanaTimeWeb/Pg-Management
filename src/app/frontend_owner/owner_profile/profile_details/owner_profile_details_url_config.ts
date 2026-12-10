const page = '/frontend_owner/owner_profile/profile_details';

/** Existing Profile Details route and existing tab links; no external API contract. */
export const OWNER_PROFILE_DETAILS_URLS = {
  page,
  legacy: '/frontend_owner/my_profile',
  personal: page + '?tab=personal',
  security: page + '?tab=security',
  sessions: page + '?tab=sessions',
} as const;

export const OWNER_PROFILE_DETAILS_API = {} as const;
