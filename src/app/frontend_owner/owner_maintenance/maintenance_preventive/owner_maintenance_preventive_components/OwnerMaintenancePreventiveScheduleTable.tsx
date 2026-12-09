import { Wrench } from 'lucide-react';
import { OWNER_MAINTENANCE_PREVENTIVE_STATUS_CONFIG, OWNER_MAINTENANCE_PREVENTIVE_SCHEDULE_COLUMNS } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_constants/OwnerMaintenancePreventiveConstants';
import type { OwnerMaintenancePreventiveScheduleRecord } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_types/OwnerMaintenancePreventiveTypes';

interface OwnerMaintenancePreventiveScheduleTableProps {
  schedule: OwnerMaintenancePreventiveScheduleRecord[];
}

export function OwnerMaintenancePreventiveScheduleTable({ schedule }: OwnerMaintenancePreventiveScheduleTableProps) {
  const statusBadge = (status: string) => {
    const cfg = OWNER_MAINTENANCE_PREVENTIVE_STATUS_CONFIG[status] || { color: 'text-secondary', bg: 'bg-page', label: status };
    return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color} ${cfg.bg}`}>{cfg.label}</span>;
  };

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-border">
        <h2 className="text-base font-bold text-primary">Preventive Maintenance Schedule</h2>
        <p className="text-xs text-secondary mt-0.5">Recurring asset maintenance tasks</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-page border-b border-border">
              {OWNER_MAINTENANCE_PREVENTIVE_SCHEDULE_COLUMNS.map(h => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {schedule.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-16 text-secondary">No preventive schedule found.</td></tr>
            ) : schedule.map(item => (
              <tr key={item.id} className="border-b border-border hover:bg-page/50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md bg-[rgba(45,125,154,0.1)] flex items-center justify-center shrink-0">
                      <Wrench className="w-3.5 h-3.5 text-[#2D7D9A]" />
                    </div>
                    <span className="font-semibold text-primary">{item.asset}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-secondary">{item.task}</td>
                <td className="px-4 py-3">
                  <span className="text-xs bg-[rgba(45,125,154,0.1)] text-[#2D7D9A] font-medium px-2 py-0.5 rounded-full">{item.frequency}</span>
                </td>
                <td className="px-4 py-3 text-secondary text-xs">
                  {item.lastDone ? new Date(item.lastDone).toLocaleDateString('en-IN') : '—'}
                </td>
                <td className="px-4 py-3 text-xs font-medium">
                  {item.nextDue ? new Date(item.nextDue).toLocaleDateString('en-IN') : '—'}
                </td>
                <td className="px-4 py-3">{statusBadge(item.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
