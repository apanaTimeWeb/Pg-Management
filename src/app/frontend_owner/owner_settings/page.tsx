import { redirect } from 'next/navigation';
import { OWNER_SETTINGS_CONFIGURATION_ROUTES } from './settings_configuration/owner_settings_configuration_url_config';

/** Original operational destination, forwarding all query values including repeated keys. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach((entry) => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const query = params.toString();
  redirect(OWNER_SETTINGS_CONFIGURATION_ROUTES.page + (query ? '?' + query : ''));
}
