/** Canonical property routes, including internal wizard and dynamic detail. */
const page = '/frontend_owner/owner_properties/properties_directory';
export const OWNER_PROPERTIES_DIRECTORY_URLS = { page, overview: page + '?view=overview', create: page + '/create', detail: (id: string) => page + '/' + encodeURIComponent(id) } as const;
