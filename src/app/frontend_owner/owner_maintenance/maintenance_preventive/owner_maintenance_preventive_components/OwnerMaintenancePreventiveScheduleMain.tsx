'use client';

import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { useOwnerMaintenancePreventiveSchedule } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_hooks/useOwnerMaintenancePreventiveSchedule';
import { OwnerMaintenancePreventiveScheduleTable } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveScheduleTable';

export function OwnerMaintenancePreventiveScheduleMain() {
  const { selectedPropertyId } = useOwnerPropertyContext();
  const { schedule, loadSchedule } = useOwnerMaintenancePreventiveSchedule(selectedPropertyId);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    loadSchedule();
    setLoading(false);
  };

  useEffect(() => { load(); }, [selectedPropertyId]);

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex items-center justify-end">
        <button onClick={load} className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-md text-sm font-medium text-primary hover:border-primary transition-colors">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>
      <OwnerMaintenancePreventiveScheduleTable schedule={schedule} />
    </div>
  );
}
