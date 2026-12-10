// @ts-nocheck
'use client';

// RESPONSIBILITY: Renders the OwnerMaintenanceMain component with Complaints, AMC Contracts, and Preventive Schedule.

import { useState, useEffect } from 'react';
import { Wrench, Shield, Calendar, AlertTriangle, CheckCircle2, Clock, Plus, RefreshCw } from 'lucide-react';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { useOwnerMaintenanceContracts } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_hooks/useOwnerMaintenanceContracts';
import { OwnerMaintenanceContractsTable } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_components/OwnerMaintenanceContractsTable';
import { useOwnerMaintenancePreventiveSchedule } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_hooks/useOwnerMaintenancePreventiveSchedule';
import { OwnerMaintenancePreventiveScheduleTable } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_components/OwnerMaintenancePreventiveScheduleTable';
import { useOwnerComplaintsTicketsLog } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_hooks/useOwnerComplaintsTicketsLog';
import { OwnerComplaintsTicketsLogTable } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsLogTable';

type MainTab = 'amc' | 'preventive' | 'log';

export function OwnerMaintenanceMain() {
  const { properties, selectedPropertyId } = useOwnerPropertyContext();
  const [activeTab, setActiveTab] = useState<MainTab>('amc');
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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-primary flex items-center gap-2">
            <Wrench className="w-6 h-6 text-[#2D7D9A]" /> Maintenance Management
          </h1>
          <p className="text-sm text-secondary mt-1">AMC contracts, preventive schedule, and complaint log.</p>
        </div>
        <button onClick={load} className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-md text-sm font-medium text-primary hover:border-primary transition-colors">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Shield,       label: 'Active AMC',       value: activeAmc,                     color: 'text-success',   bg: 'bg-success-bg' },
          { icon: AlertTriangle,label: 'Expiring Soon',    value: expiringAmc,                   color: 'text-warning',   bg: 'bg-warning-bg' },
          { icon: Clock,        label: 'Overdue Tasks',    value: overdueSchedule,               color: 'text-danger',    bg: 'bg-danger-bg' },
          { icon: Wrench,       label: 'Total Complaints', value: totalComplaints,             color: 'text-[#2D7D9A]', bg: 'bg-[rgba(45,125,154,0.1)]' },
        ].map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${bg} mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="text-2xl font-bold text-primary">{value}</div>
            <div className="text-xs text-secondary uppercase tracking-wider mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-card border border-border rounded-xl p-1 w-fit">
        {([
          { key: 'amc',        label: 'AMC Contracts',        icon: Shield },
          { key: 'preventive', label: 'Preventive Schedule',  icon: Calendar },
          { key: 'log',        label: 'Complaint Log',        icon: Wrench },
        ] as const).map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setActiveTab(key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${activeTab === key ? 'bg-[#2D7D9A] text-white' : 'text-secondary hover:text-primary'}`}>
            <Icon className="w-3.5 h-3.5" /> {label}
          </button>
        ))}
      </div>

      {/* AMC Contracts Tab */}
      {activeTab === 'amc' && <OwnerMaintenanceContractsTable amcContracts={amcContracts} totalAmcValue={totalAmcValue} />}

      {/* Preventive Schedule Tab */}
      {activeTab === 'preventive' && <OwnerMaintenancePreventiveScheduleTable schedule={schedule} />}

      {/* Complaint Log Tab */}
      {activeTab === 'log' && <OwnerComplaintsTicketsLogTable complaints={complaints} />}
    </div>
  );
}
