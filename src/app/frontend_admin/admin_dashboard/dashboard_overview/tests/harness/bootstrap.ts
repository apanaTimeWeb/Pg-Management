/** Test-only transport; one dedicated interceptor per harness session. Never use in a route. */
import { adminDashboardOverviewMockQueryOptions, createAdminDashboardOverviewHandlers } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/handlers/admin_dashboard_overview.handlers';
import type { AdminDashboardOverviewRequest } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';
import type { AdminDashboardOverviewScenario } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/mocks/scenarios/admin_dashboard_overview.scenarios';

type Handlers = ReturnType<typeof createAdminDashboardOverviewHandlers>;
export interface DashboardTestInterceptor { resetHandlers: (...handlers: Handlers) => void }
/** The existing handler deliberately rejects any other scope. Serialize installation + fetch +
 * body consumption so consolidated and property queries cannot overwrite each other's handlers. */
export function createDashboardHarnessTransport(interceptor: DashboardTestInterceptor, interceptedFetch: typeof fetch) {
  let tail: Promise<void> = Promise.resolve();
  let closed = false;
  return {
    options(request: AdminDashboardOverviewRequest, scenario: AdminDashboardOverviewScenario) {
      const options = adminDashboardOverviewMockQueryOptions(request, scenario, interceptedFetch);
      return { ...options, queryFn: ({ signal }: { signal: AbortSignal }) => {
        const result = tail.then(async () => {
          if (closed || signal.aborted) throw new DOMException('Fixture request cancelled', 'AbortError');
          interceptor.resetHandlers(...createAdminDashboardOverviewHandlers(scenario, request));
          return options.queryFn({ signal });
        });
        tail = result.then(() => undefined, () => undefined);
        return result;
      }};
    },
    async close() { closed = true; await tail; interceptor.resetHandlers(); },
  };
}
export type DashboardHarnessTransport = ReturnType<typeof createDashboardHarnessTransport>;

/** Explicit isolated localhost mount only. Worker asset must be generated in the disposable host.
 * Never call from the app, a shared MSW environment, or a deployed origin. */
export async function mountAdminDashboardOverviewHarness(container: HTMLElement) {
  if (!['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) throw new Error('Local test host required');
  const [{ setupWorker }, { createRoot }, { createElement }, { AdminDashboardOverviewHarness }] = await Promise.all([
    import('msw/browser'), import('react-dom/client'), import('react'), import('./AdminDashboardOverviewHarness'),
  ]);
  const worker = setupWorker();
  await worker.start({ onUnhandledRequest: 'error', serviceWorker: { url: '/mockServiceWorker.js' } });
  const transport = createDashboardHarnessTransport(worker, (...args) => globalThis.fetch(...args));
  const root = createRoot(container);
  root.render(createElement(AdminDashboardOverviewHarness, { transport }));
  return async () => { root.unmount(); await transport.close(); worker.stop(); };
}
