/** Canonical rooms directory, matrix view and dynamic details. */
const page = '/frontend_owner/owner_rooms/rooms_directory';
export const OWNER_ROOMS_DIRECTORY_URLS = { page, overview: page + '?view=overview', detail: (id: string) => page + '/' + encodeURIComponent(id) } as const;
