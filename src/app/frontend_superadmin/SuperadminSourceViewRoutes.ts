// Role-host route policy only. Feature ownership and allowed tabs stay in each capability.
export type SuperadminSourceSearchParams = Record<string, string | string[] | undefined>;

export function resolveSuperadminSourceView(params: SuperadminSourceSearchParams, allowedTabs: readonly string[]) {
  // An archive is an explicit opt-in, never the fallback for an invalid or ambiguous tab.
  const workspace = params.view !== 'records';
  // Reject ambiguous repeated view selectors consistently with navigation active-state matching.
  const tab = !Array.isArray(params.view) && typeof params.tab === 'string' && allowedTabs.includes(params.tab) ? params.tab : undefined;
  return { workspace, tab };
}

// Domain aliases preserve all query values; extracted workflows consume only the tab selector.
export function superadminSourceRouteHref(destination: string, params: SuperadminSourceSearchParams, omitTab = false): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (omitTab && key === 'tab') continue;
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  return destination + (suffix ? '?' + suffix : '');
}

export function superadminExtractedWorkflowHref(destination: string, params: SuperadminSourceSearchParams): string {
  return superadminSourceRouteHref(destination, params, true);
}
