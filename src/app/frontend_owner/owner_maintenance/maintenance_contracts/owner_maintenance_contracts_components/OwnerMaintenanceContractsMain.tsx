'use client';

import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { useOwnerMaintenanceContracts } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_hooks/useOwnerMaintenanceContracts';
import { OwnerMaintenanceContractsTable } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_components/OwnerMaintenanceContractsTable';

export function OwnerMaintenanceContractsMain() {
  const { selectedPropertyId } = useOwnerPropertyContext();
  const { amcContracts, loadAmcContracts, totalAmcValue } = useOwnerMaintenanceContracts(selectedPropertyId);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    loadAmcContracts();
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
      <OwnerMaintenanceContractsTable amcContracts={amcContracts} totalAmcValue={totalAmcValue} />
    </div>
  );
}
