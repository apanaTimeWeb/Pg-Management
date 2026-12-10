import { redirect } from 'next/navigation';
import { OWNER_MAINTENANCE_ROUTES } from '@/app/frontend_owner/owner_maintenance/owner_maintenance_url_config';
import { ownerMaintenanceRouteRedirect, type OwnerMaintenanceRouteQuery } from '@/app/frontend_owner/owner_maintenance/(owner_maintenance_management)/owner_maintenance_management_utilities/OwnerMaintenanceRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerMaintenanceRouteQuery> }) {
  redirect(ownerMaintenanceRouteRedirect(OWNER_MAINTENANCE_ROUTES.management, await searchParams));
}
