// RESPONSIBILITY: Pure route matching for navigation active states.
export function superadminNavigationPathMatches(pathname: string, href: string): boolean {
  const path = href.split('?')[0] ?? href;
  return pathname === path || pathname.startsWith(path + '/');
}
export function superadminNavigationLinkMatches(pathname: string, search: URLSearchParams, href: string): boolean {
  if (!superadminNavigationPathMatches(pathname, href)) return false;
  const query = href.split('?')[1];
  if (!query) return true;
  const expected = new URLSearchParams(query);
  // Repeated scalar selectors are ambiguous; archived views are not active business tabs.
  if (search.getAll('view').length > 1 || search.get('view') === 'records') return false;
  return Array.from(expected).every(([key, value]) => {
    const actual = search.getAll(key);
    return actual.length === 1 && actual[0] === value;
  });
}
