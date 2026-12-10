'use client';

// RESPONSIBILITY: Route-only host composition of autonomous leaf views; no business reads or calculations.

import { useState, useEffect } from 'react';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { useOwnerMaintenanceContracts } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_hooks/useOwnerMaintenanceContracts';
import { OwnerMaintenanceContractsTable } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_components/OwnerMaintenanceContractsTable';
import { useOwnerMaintenancePreventiveSchedule } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_hooks/useOwnerMaintenancePreventiveSchedule';
import { OwnerMaintenancePreventiveScheduleTable } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveScheduleTable';
import { useOwnerComplaintsTicketsLog } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_hooks/useOwnerComplaintsTicketsLog';
import { OwnerComplaintsTicketsLogTable } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsLogTable';

import { OwnerMaintenanceManagementHeader } from '@/app/frontend_owner/owner_maintenance/(owner_maintenance_management)/owner_maintenance_management_components/OwnerMaintenanceManagementHeader';
import { OwnerMaintenanceManagementStatistics } from '@/app/frontend_owner/owner_maintenance/(owner_maintenance_management)/owner_maintenance_management_components/OwnerMaintenanceManagementStatistics';
import { OwnerMaintenanceManagementTabs, type OwnerMaintenanceManagementTab } from '@/app/frontend_owner/owner_maintenance/(owner_maintenance_management)/owner_maintenance_management_components/OwnerMaintenanceManagementTabs';

export function OwnerMaintenanceManagementComposition() {
  const { selectedPropertyId } = useOwnerPropertyContext();
  const [activeTab, setActiveTab] = useState<OwnerMaintenanceManagementTab>('amc');
  const { amcContracts, loadAmcContracts, totalAmcValue, activeAmc, expiringAmc } = useOwnerMaintenanceContracts(selectedPropertyId);
  const { schedule, loadSchedule, overdueSchedule } = useOwnerMaintenancePreventiveSchedule(selectedPropertyId);
  const { complaints, loadComplaints, totalComplaints } = useOwnerComplaintsTicketsLog(selectedPropertyId);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    loadAmcContracts();
    loadSchedule();
    loadComplaints();
    setLoading(false);
  };

  useEffect(() => { load(); }, [selectedPropertyId]);

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">

      <OwnerMaintenanceManagementHeader load={load} />
      <OwnerMaintenanceManagementStatistics activeAmc={activeAmc} expiringAmc={expiringAmc} overdueSchedule={overdueSchedule} totalComplaints={totalComplaints} />
      <OwnerMaintenanceManagementTabs activeTab={activeTab} setActiveTab={setActiveTab} />


      {/* AMC Contracts Tab */}
      {activeTab === 'amc' && <OwnerMaintenanceContractsTable amcContracts={amcContracts} totalAmcValue={totalAmcValue} />}

      {/* Preventive Schedule Tab */}
      {activeTab === 'preventive' && <OwnerMaintenancePreventiveScheduleTable schedule={schedule} />}

      {/* Complaint Log Tab */}
      {activeTab === 'log' && <OwnerComplaintsTicketsLogTable complaints={complaints} />}
    </div>
  );
}
