export type OwnerInventoryDamageLossRouteQuery = Record<string, string | string[] | undefined>;

/** Routing only: forward unrelated and repeated query values from the legacy route. */
export function ownerInventoryDamageLossRedirect(path: string, query: OwnerInventoryDamageLossRouteQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach(entry => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const suffix = params.toString();
  return suffix ? `${path}?${suffix}` : path;
}
