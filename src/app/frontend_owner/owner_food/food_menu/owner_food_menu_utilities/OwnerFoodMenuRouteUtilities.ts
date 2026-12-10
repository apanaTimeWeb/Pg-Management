export type OwnerFoodMenuRouteQuery = Record<string, string | string[] | undefined>;

/** Routing only: preserve unrelated and repeated query parameters. */
export function ownerFoodMenuRedirect(path: string, query: OwnerFoodMenuRouteQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach(entry => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const suffix = params.toString();
  return suffix ? `${path}?${suffix}` : path;
}
