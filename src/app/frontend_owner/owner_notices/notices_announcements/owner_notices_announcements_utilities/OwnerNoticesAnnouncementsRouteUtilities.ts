export type OwnerNoticesAnnouncementsRouteQuery = Record<string, string | string[] | undefined>;

/** Preserve repeated and unrelated query parameters. */
export function ownerNoticesAnnouncementsRedirect(path: string, query: OwnerNoticesAnnouncementsRouteQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach(entry => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const suffix = params.toString();
  return suffix ? `${path}?${suffix}` : path;
}
