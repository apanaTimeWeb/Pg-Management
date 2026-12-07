import { superadminSourceRouteHref } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/config/superadmin_data_governance_records.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  // Canonical capability route owns extracted-workflow dispatch, including archive precedence.
  redirect(superadminSourceRouteHref(SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES.screen, params));
}
