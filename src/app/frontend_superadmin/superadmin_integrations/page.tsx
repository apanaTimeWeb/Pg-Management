// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/config/superadmin_integrations_providers.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES.screen + (suffix ? '?' + suffix : ''));
}
