import { OwnerMaintenancePreventiveSampleMain } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveSampleMain';
import { OwnerMaintenancePreventiveScheduleMain } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveScheduleMain';

interface OwnerMaintenancePreventiveMainProps {
  view?: string | string[];
}

/** Canonical module entry; view-specific components retain their separate state and behavior. */
export function OwnerMaintenancePreventiveMain({ view }: OwnerMaintenancePreventiveMainProps) {
  if (view === 'schedule') return <OwnerMaintenancePreventiveScheduleMain />;
  return <OwnerMaintenancePreventiveSampleMain />;
}
