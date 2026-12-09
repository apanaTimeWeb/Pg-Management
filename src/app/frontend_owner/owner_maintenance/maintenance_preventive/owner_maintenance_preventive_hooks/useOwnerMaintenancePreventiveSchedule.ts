'use client';

import { useState } from 'react';
import type { OwnerMaintenancePreventiveScheduleRecord } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_types/OwnerMaintenancePreventiveTypes';

/** Caller controls refresh timing to preserve the existing mixed view's load order. */
export function useOwnerMaintenancePreventiveSchedule(selectedPropertyId: string) {
  const [schedule, setSchedule] = useState<OwnerMaintenancePreventiveScheduleRecord[]>([]);

  const loadSchedule = () => {
    const propFilter = (arr: OwnerMaintenancePreventiveScheduleRecord[]) => selectedPropertyId === 'all' ? arr : arr.filter(x => x.propertyId === selectedPropertyId);
    setSchedule(propFilter(JSON.parse(localStorage.getItem('spg_preventive_schedule') || '[]')));
  };

  const overdueSchedule = schedule.filter(s => s.status === 'Overdue').length;

  return { schedule, loadSchedule, overdueSchedule };
}
