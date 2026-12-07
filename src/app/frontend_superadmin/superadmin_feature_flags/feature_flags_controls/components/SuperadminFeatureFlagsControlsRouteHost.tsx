// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminFeatureFlagsControlsMain } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsControlsMain';
import { SUPERADMIN_FEATURE_FLAGS_CONTROLS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/config/superadmin_feature_flags_controls.url_config';

export function SuperadminFeatureFlagsControlsRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminFeatureFlagsControlsMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_FEATURE_FLAGS_CONTROLS_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
