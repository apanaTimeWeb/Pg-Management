import { OwnerMaintenancePreventiveSampleMain } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveSampleMain';
import { OwnerMaintenancePreventiveScheduleMain } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveScheduleMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  if (view === 'schedule') return <OwnerMaintenancePreventiveScheduleMain />;
  return <OwnerMaintenancePreventiveSampleMain />;
}
