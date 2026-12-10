export type OwnerInventoryRouteQuery = Record<string, string | string[] | undefined>;

/** Pure routing: forward all unrelated and repeated query values on default redirect. */
export function ownerInventoryRouteRedirect(path: string, query: OwnerInventoryRouteQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach(entry => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const suffix = params.toString();
  return suffix ? `${path}?${suffix}` : path;
}
