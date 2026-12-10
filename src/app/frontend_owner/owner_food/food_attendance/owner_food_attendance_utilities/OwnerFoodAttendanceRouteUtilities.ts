export type OwnerFoodAttendanceRouteQuery = Record<string, string | string[] | undefined>;

/** Pure routing: preserve unrelated and repeated query values. */
export function ownerFoodAttendanceRedirect(path: string, query: OwnerFoodAttendanceRouteQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach(entry => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const suffix = params.toString();
  return suffix ? `${path}?${suffix}` : path;
}
