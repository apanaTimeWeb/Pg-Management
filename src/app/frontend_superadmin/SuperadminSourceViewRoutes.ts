// Role-host route policy only. Feature ownership and allowed tabs stay in each capability.
export type SuperadminSourceSearchParams = Record<string, string | string[] | undefined>;

export function resolveSuperadminSourceView(params: SuperadminSourceSearchParams, allowedTabs: readonly string[]) {
  // An archive is an explicit opt-in, never the fallback for an invalid or ambiguous tab.
  const workspace = params.view !== 'records';
  const tab = typeof params.tab === 'string' && allowedTabs.includes(params.tab) ? params.tab : undefined;
  return { workspace, tab };
}

// Extracted workflows retain their existing destination and all non-tab query values.
export function superadminExtractedWorkflowHref(destination: string, params: SuperadminSourceSearchParams): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (key === 'tab') continue;
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  return destination + (suffix ? '?' + suffix : '');
}
