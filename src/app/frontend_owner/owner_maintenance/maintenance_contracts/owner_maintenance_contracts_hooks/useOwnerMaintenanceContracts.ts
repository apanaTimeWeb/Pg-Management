'use client';

import { useState } from 'react';
import type { OwnerMaintenanceContractsRecord } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_types/OwnerMaintenanceContractsTypes';

/** The caller owns refresh timing so the existing mixed view can refresh all datasets together. */
export function useOwnerMaintenanceContracts(selectedPropertyId: string) {
  const [amcContracts, setAmcContracts] = useState<OwnerMaintenanceContractsRecord[]>([]);

  const loadAmcContracts = () => {
    const propFilter = (arr: OwnerMaintenanceContractsRecord[]) => selectedPropertyId === 'all' ? arr : arr.filter(x => x.propertyId === selectedPropertyId);
    setAmcContracts(propFilter(JSON.parse(localStorage.getItem('spg_amc_contracts') || '[]')).filter(a => !a.isDeleted));
  };

  const totalAmcValue = amcContracts.reduce((s, a) => s + a.amount, 0);
  const activeAmc = amcContracts.filter(a => a.status === 'Active').length;
  const expiringAmc = amcContracts.filter(a => a.status === 'Expiring').length;

  return { amcContracts, loadAmcContracts, totalAmcValue, activeAmc, expiringAmc };
}
