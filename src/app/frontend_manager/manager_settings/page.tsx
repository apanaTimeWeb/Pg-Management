import { redirect } from 'next/navigation';
import { MANAGER_SETTINGS_CONFIGURATION_ROUTES } from '@/app/frontend_manager/manager_settings/settings_configuration/config/manager_settings_configuration.url_config';
export default async function ManagerSettingsDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_SETTINGS_CONFIGURATION_ROUTES.page + (suffix ? '?' + suffix : ''));
}
