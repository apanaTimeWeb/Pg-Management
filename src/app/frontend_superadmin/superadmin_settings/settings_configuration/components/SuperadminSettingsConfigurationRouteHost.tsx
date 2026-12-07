// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminSettingsConfigurationMain } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationMain';
import { SUPERADMIN_SETTINGS_CONFIGURATION_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/config/superadmin_settings_configuration.url_config';

export function SuperadminSettingsConfigurationRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminSettingsConfigurationMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_SETTINGS_CONFIGURATION_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
