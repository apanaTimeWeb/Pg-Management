/** Test-only, exclusive interceptor. Never import from an application route. */
import { createAdminAccommodationPropertiesHandlers, adminAccommodationPropertiesMockQueryOptions } from '../../mocks/handlers/admin_accommodation_properties.handlers';
import type { AdminAccommodationPropertiesRequest } from '../../types/admin_accommodation_properties.types';
import type { AdminAccommodationPropertiesScenario } from '../../mocks/scenarios/admin_accommodation_properties.scenarios';

type Handlers = ReturnType<typeof createAdminAccommodationPropertiesHandlers>;
export interface PropertiesTestInterceptor { resetHandlers: (...handlers: Handlers) => void }
export function createPropertiesHarnessTransport(interceptor: PropertiesTestInterceptor, interceptedFetch: typeof fetch) {
  let tail: Promise<void> = Promise.resolve();
  let closed = false;
  return {
    options(request: AdminAccommodationPropertiesRequest, scenario: AdminAccommodationPropertiesScenario) {
      const options = adminAccommodationPropertiesMockQueryOptions(request, scenario, interceptedFetch);
      return { ...options, queryFn: ({ signal }: { signal: AbortSignal }) => {
        const task = tail.then(async () => {
          if (closed || signal.aborted) throw new DOMException('Fixture request cancelled', 'AbortError');
          interceptor.resetHandlers(...createAdminAccommodationPropertiesHandlers(scenario, request));
          const result = await options.queryFn({ signal });
          if (closed || signal.aborted) throw new DOMException('Fixture request cancelled', 'AbortError');
          return result;
        });
        tail = task.then(() => undefined, () => undefined);
        return task;
      }};
    },
    async close() { closed = true; await tail; interceptor.resetHandlers(); },
  };
}
export type PropertiesHarnessTransport = ReturnType<typeof createPropertiesHarnessTransport>;

/** Call only in a disposable loopback host with a generated MSW worker asset. */
export async function mountAdminAccommodationPropertiesHarness(container: HTMLElement) {
  if (!['localhost','127.0.0.1','[::1]'].includes(window.location.hostname)) throw new Error('Local test host required');
  const [{ setupWorker }, { createRoot }, { createElement }, { AdminAccommodationPropertiesHarness }] = await Promise.all([
    import('msw/browser'), import('react-dom/client'), import('react'), import('./AdminAccommodationPropertiesHarness'),
  ]);
  const worker = setupWorker();
  await worker.start({ onUnhandledRequest: 'error', serviceWorker: { url: '/mockServiceWorker.js' } });
  const transport = createPropertiesHarnessTransport(worker, (...args) => globalThis.fetch(...args));
  const root = createRoot(container);
  root.render(createElement(AdminAccommodationPropertiesHarness, { transport, enableBrowserTheme: true }));
  return async () => { root.unmount(); try { await transport.close(); } finally { worker.stop(); } };
}
