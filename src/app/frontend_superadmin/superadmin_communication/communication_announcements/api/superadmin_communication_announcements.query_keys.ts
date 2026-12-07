// Contract readiness only: no transport or server authority is inferred.
// Host must supply scope from a verified session; do not derive it from demo storage.
export interface QueryTenantScope {
  readonly tenantId: string;
  readonly branchId?: string | null;
  readonly userId: string;
}

export type QueryKeyFilters = Readonly<Record<string, string | number | boolean | null>>;

function requireIdentity(value: string): string {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Verified query scope or resource identity is required.');
  return value;
}

function scopeKey(scope: QueryTenantScope) {
  if (!scope) throw new Error('Verified query scope is required.');
  return ['superadmin_communication_announcements', requireIdentity(scope.tenantId), scope.branchId == null ? null : requireIdentity(scope.branchId), requireIdentity(scope.userId)] as const;
}

function snapshotFilters(filters: QueryKeyFilters): QueryKeyFilters {
  const entries = Object.entries(filters);
  if (entries.some(([, value]) => value !== null && typeof value !== 'string' && typeof value !== 'boolean' && !(typeof value === 'number' && Number.isFinite(value)))) {
    throw new Error('Invalid query key filter.');
  }
  return Object.freeze(Object.fromEntries(entries));
}

/** Reserved cache namespaces, not an assertion that list/detail endpoints exist. */
export const SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_QUERY_KEYS = {
  all: scopeKey,
  lists: (scope: QueryTenantScope) => [...scopeKey(scope), 'list'] as const,
  list: (scope: QueryTenantScope, filters: QueryKeyFilters) => [...scopeKey(scope), 'list', snapshotFilters(filters)] as const,
  details: (scope: QueryTenantScope) => [...scopeKey(scope), 'detail'] as const,
  detail: (scope: QueryTenantScope, id: string) => [...scopeKey(scope), 'detail', requireIdentity(id)] as const,
};
