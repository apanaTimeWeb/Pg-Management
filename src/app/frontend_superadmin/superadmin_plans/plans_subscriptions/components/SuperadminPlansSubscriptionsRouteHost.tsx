// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminPlansSubscriptionsMain } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsMain';
import { SUPERADMIN_PLANS_SUBSCRIPTIONS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/config/superadmin_plans_subscriptions.url_config';

export function SuperadminPlansSubscriptionsRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminPlansSubscriptionsMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_PLANS_SUBSCRIPTIONS_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
