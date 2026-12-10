import { OwnerMaintenancePreventiveMain } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  return <OwnerMaintenancePreventiveMain view={view} />;
}
