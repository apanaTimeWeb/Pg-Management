export type OwnerMaintenanceRouteQuery = Record<string, string | string[] | undefined>;

/** Keep unrelated query values, including repeated values; fixed destination keys win. */
export function ownerMaintenanceRouteRedirect(destination: string, values: OwnerMaintenanceRouteQuery): string {
  const [path, search = ''] = destination.split('?');
  const params = new URLSearchParams(search);
  const fixedKeys = new Set(params.keys());
  for (const [key, value] of Object.entries(values)) {
    if (fixedKeys.has(key) || value === undefined) continue;
    if (Array.isArray(value)) value.forEach(item => params.append(key, item));
    else params.set(key, value);
  }
  return params.size ? `${path}?${params.toString()}` : path;
}
