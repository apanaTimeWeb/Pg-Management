/** PF-006 test-only host adapters. Never alias these into a production build. */
import { createContext, createElement, useContext } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import type { RequestHandler } from 'msw';
import type { OwnerDashboardOverviewHostContracts, OwnerDashboardOverviewHostPropertyContext } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/contracts/host-stubs';
import type { OwnerDashboardOverviewFixtureRequest, OwnerDashboardOverviewMetrics } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/types/owner_dashboard_overview.types';
import type { OwnerDashboardOverviewScenario } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/scenarios/owner_dashboard_overview.scenarios';
import { createOwnerDashboardOverviewHandlers, ownerDashboardOverviewMockQueryOptions } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/handlers/owner_dashboard_overview.handlers';
import { OWNER_DASHBOARD_OVERVIEW_FIXTURE_PROPERTIES, OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES, ownerDashboardOverviewFixtureRequest } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/mocks/fixtures/owner_dashboard_overview.fixtures';

export type OwnerDashboardOverviewTestGroup = keyof typeof OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES;
export type OwnerDashboardOverviewTestSnapshot = {
  ownerId: string;
  properties: OwnerDashboardOverviewHostPropertyContext['properties'];
  metrics: ReadonlyMap<string, OwnerDashboardOverviewMetrics>;
};
type Interceptor = { use: (...handlers: RequestHandler[]) => void; resetHandlers: () => void; stop: () => void };
const mockOrigin = 'https://owner-dashboard-overview.test.invalid';
const abortIfNeeded = (signal: AbortSignal) => { if (signal.aborted) throw signal.reason ?? new Error('Fixture request aborted'); };

/** Caller must already have started an isolated MSW interceptor. No live fallback.
 * Each queue item owns handler registration until the full queryFn (including parsing) finishes.
 */
export function createOwnerDashboardOverviewTestTransport(interceptor: Interceptor, interceptedFetch: typeof fetch) {
  let tail: Promise<void> = Promise.resolve();
  let closed = false;
  let shutdown: Promise<void> | undefined;
  const guardedFetch: typeof fetch = (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    if (url.origin !== mockOrigin || url.pathname !== '/read-model' || init?.method !== 'GET') throw new Error('Test transport denied');
    return interceptedFetch(input, init);
  };
  const read = (input: OwnerDashboardOverviewFixtureRequest, scenario: OwnerDashboardOverviewScenario, signal: AbortSignal) => {
    if (closed) return Promise.reject(new Error('Test transport closed'));
    const run = tail.then(async () => {
      abortIfNeeded(signal);
      const request = ownerDashboardOverviewFixtureRequest(input);
      interceptor.resetHandlers();
      try {
        interceptor.use(...createOwnerDashboardOverviewHandlers(scenario, request));
        return await ownerDashboardOverviewMockQueryOptions(request, scenario, guardedFetch).queryFn({ signal });
      } finally { interceptor.resetHandlers(); }
    });
    tail = run.then(() => undefined, () => undefined);
    return run;
  };
  return { read, close() {
    if (!shutdown) {
      closed = true;
      shutdown = tail.then(() => { try { interceptor.resetHandlers(); } finally { interceptor.stop(); } });
    }
    return shutdown;
  } };
}
export type OwnerDashboardOverviewTestTransport = ReturnType<typeof createOwnerDashboardOverviewTestTransport>;

/** Test-only aggregate read, preserving the legacy hook's synchronous global/property access. */
export async function readOwnerDashboardOverviewTestSnapshot(transport: OwnerDashboardOverviewTestTransport, group: OwnerDashboardOverviewTestGroup, scenario: OwnerDashboardOverviewScenario, signal: AbortSignal): Promise<OwnerDashboardOverviewTestSnapshot> {
  const scope = OWNER_DASHBOARD_OVERVIEW_FIXTURE_SCOPES[group];
  const global = await transport.read({ scope, selection: 'all' }, scenario, signal);
  abortIfNeeded(signal);
  const metrics = new Map<string, OwnerDashboardOverviewMetrics>();
  if (global === null) return { ownerId: scope.ownerId, properties: [], metrics };
  metrics.set('all', global);
  const properties = OWNER_DASHBOARD_OVERVIEW_FIXTURE_PROPERTIES[group].map(p => ({ ...p }));
  for (const p of properties) {
    const result = await transport.read({ scope, selection: p.id }, scenario, signal);
    abortIfNeeded(signal);
    if (result === null) throw new Error('Fixture property snapshot missing');
    metrics.set(p.id, result);
  }
  return { ownerId: scope.ownerId, properties, metrics };
}

// The existing service and getSession are synchronous functions, not hooks. A single lease
// prevents concurrent harnesses from sharing the active adapter. The child mounts only after acquisition.
let active: { token: symbol; snapshot: OwnerDashboardOverviewTestSnapshot } | null = null;
export function acquireOwnerDashboardOverviewTestLease(snapshot: OwnerDashboardOverviewTestSnapshot) {
  if (active) throw new Error('Only one isolated dashboard adapter may be mounted per module instance');
  const token = Symbol('fixture lease');
  active = { token, snapshot };
  return () => { if (active?.token === token) active = null; };
}
export const OwnerDashboardOverviewTestPropertyContext = createContext<OwnerDashboardOverviewHostPropertyContext | null>(null);
export const useOwnerPropertyContext: OwnerDashboardOverviewHostContracts['useOwnerPropertyContext'] = () => {
  const context = useContext(OwnerDashboardOverviewTestPropertyContext);
  if (!context) throw new Error('Fixture property provider missing');
  return context;
};
export const getSession: OwnerDashboardOverviewHostContracts['getSession'] = () => active ? { id: active.snapshot.ownerId, role: 'owner' } : null;
export const dashboardApi: OwnerDashboardOverviewHostContracts['dashboardApi'] = { getOwnerMetrics(ownerId, selection) {
  if (!active || ownerId !== active.snapshot.ownerId) throw new Error('Fixture owner denied');
  const result = active.snapshot.metrics.get(selection);
  if (!result) throw new Error('Fixture selection denied');
  return result;
} };

/** No router, no prefetch, no navigation to a live role route. Map next/link to this
 * default export in the isolated browser host; Vitest uses the same adapter. */
export default function OwnerDashboardOverviewTestLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  if (!href.startsWith('/frontend_owner/')) throw new Error('Unexpected fixture link');
  return createElement('a', { href, className, onClick: (event: MouseEvent<HTMLAnchorElement>) => event.preventDefault() }, children);
}

/** Explicit disposable browser host only. Requires its own worker asset and alias mapping.
 * Map the three exact legacy imports to this module in the TEST host, never in the app.
 * The host must mount the harness only after this resolves; call transport.close on teardown.
 */
export async function startOwnerDashboardOverviewBrowserTransport() {
  if (typeof window === 'undefined' || !['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname) || window.location.pathname.startsWith('/frontend_')) throw new Error('Isolated loopback test host required');
  const { setupWorker } = await import('msw/browser');
  const worker = setupWorker();
  await worker.start({ onUnhandledRequest(request, print) { if (new URL(request.url).origin === mockOrigin) print.error(); }, serviceWorker: { url: '/mockServiceWorker.js' }, quiet: true });
  return createOwnerDashboardOverviewTestTransport({ use: (...handlers) => worker.use(...handlers), resetHandlers: () => worker.resetHandlers(), stop: () => worker.stop() }, (input, init) => fetch(input, init));
}
