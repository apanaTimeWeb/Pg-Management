// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminInfrastructureHealthMain } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/components/SuperadminInfrastructureHealthMain';
import { SUPERADMIN_INFRASTRUCTURE_HEALTH_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/config/superadmin_infrastructure_health.url_config';

export function SuperadminInfrastructureHealthRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminInfrastructureHealthMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_INFRASTRUCTURE_HEALTH_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
