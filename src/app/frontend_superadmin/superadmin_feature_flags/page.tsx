// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_FEATURE_FLAGS_CONTROLS_ROUTES } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/config/superadmin_feature_flags_controls.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(SUPERADMIN_FEATURE_FLAGS_CONTROLS_ROUTES.screen + (suffix ? '?' + suffix : ''));
}
