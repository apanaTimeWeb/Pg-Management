'use client';

import { Plus, Wrench } from 'lucide-react';
import { useOwnerMaintenancePreventiveSample } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_hooks/useOwnerMaintenancePreventiveSample';
import { OwnerMaintenancePreventiveSampleModal } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveSampleModal';
import { OwnerMaintenancePreventiveSampleTable } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveSampleTable';

export function OwnerMaintenancePreventiveSampleMain() {
  const { searchTerm, setSearchTerm, isModalOpen, setIsModalOpen, filteredTickets, submitTask } = useOwnerMaintenancePreventiveSample();

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2"><Wrench className="w-6 h-6 text-red-500"/> Complaints: Maintenance</h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Manage maintenance tasks and student complaints.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors">
            <Plus className="w-4 h-4" /> Create Task
          </button>
        </div>
      </div>

      {isModalOpen && <OwnerMaintenancePreventiveSampleModal onClose={() => setIsModalOpen(false)} onSubmit={submitTask} />}
      <OwnerMaintenancePreventiveSampleTable filteredTickets={filteredTickets} searchTerm={searchTerm} onSearch={setSearchTerm} />
    </div>
  );
}
