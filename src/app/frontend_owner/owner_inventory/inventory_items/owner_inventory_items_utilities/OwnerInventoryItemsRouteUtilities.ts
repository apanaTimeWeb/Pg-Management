export type OwnerInventoryItemsRouteQuery = Record<string, string | string[] | undefined>;

/** Routing only: preserve unrelated and repeated legacy query parameters. */
export function ownerInventoryItemsRedirect(path: string, query: OwnerInventoryItemsRouteQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach(entry => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const suffix = params.toString();
  return suffix ? `${path}?${suffix}` : path;
}
