import { superadminSourceRouteHref } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/config/superadmin_properties_portfolio.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  // Canonical capability route owns extracted-workflow dispatch, including archive precedence.
  redirect(superadminSourceRouteHref(SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.screen, params));
}
