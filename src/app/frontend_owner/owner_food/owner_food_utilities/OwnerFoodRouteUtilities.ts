export type OwnerFoodRouteQuery = Record<string, string | string[] | undefined>;

/** Preserve unrelated and repeated query values on domain and overview redirects. */
export function ownerFoodRouteRedirect(path: string, query: OwnerFoodRouteQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach(entry => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const suffix = params.toString();
  return suffix ? `${path}?${suffix}` : path;
}
