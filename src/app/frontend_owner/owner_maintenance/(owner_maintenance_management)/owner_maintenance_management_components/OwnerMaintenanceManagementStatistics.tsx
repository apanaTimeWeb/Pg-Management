import { Wrench, Shield, AlertTriangle, Clock } from 'lucide-react';

interface OwnerMaintenanceManagementStatisticsProps {
  activeAmc: number;
  expiringAmc: number;
  overdueSchedule: number;
  totalComplaints: number;
}

/** Presentation only: all four values originate in their owning leaf hooks. */
export function OwnerMaintenanceManagementStatistics({ activeAmc, expiringAmc, overdueSchedule, totalComplaints }: OwnerMaintenanceManagementStatisticsProps) {
  return (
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
  );
}
