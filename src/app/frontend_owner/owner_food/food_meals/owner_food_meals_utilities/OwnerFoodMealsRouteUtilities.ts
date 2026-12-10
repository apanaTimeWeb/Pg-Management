export type OwnerFoodMealsRouteQuery = Record<string, string | string[] | undefined>;

/** Pure routing: retain unrelated and repeated query values on the legacy redirect. */
export function ownerFoodMealsRedirect(path: string, query: OwnerFoodMealsRouteQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach(entry => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const suffix = params.toString();
  return suffix ? `${path}?${suffix}` : path;
}
