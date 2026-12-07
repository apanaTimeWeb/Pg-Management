// RESPONSIBILITY: Pure route matching for navigation active states.
export function superadminNavigationPathMatches(pathname: string, href: string): boolean {
  const path = href.split('?')[0] ?? href;
  return pathname === path || pathname.startsWith(path + '/');
}
export function superadminNavigationLinkMatches(pathname: string, search: URLSearchParams, href: string): boolean {
  if (!superadminNavigationPathMatches(pathname, href)) return false;
  const query = href.split('?')[1];
  if (!query) return true;
  return Array.from(new URLSearchParams(query)).every(([key, value]) => search.get(key) === value);
}
