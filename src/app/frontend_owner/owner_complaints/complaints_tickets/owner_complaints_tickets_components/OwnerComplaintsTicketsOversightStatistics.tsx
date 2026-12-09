import { MessageSquare, CheckCircle2, Clock, AlertTriangle, TrendingUp } from 'lucide-react';
import type { OwnerComplaintsTicketsOversightMetrics } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';

export function OwnerComplaintsTicketsOversightStatistics({ total, resolved, pending, inProgress, resolutionRate }: OwnerComplaintsTicketsOversightMetrics) {
  return (
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { icon: MessageSquare, label: 'Total',       value: total,           color: 'text-[#2D7D9A]',  bg: 'bg-[rgba(45,125,154,0.1)]' },
          { icon: CheckCircle2,  label: 'Resolved',    value: resolved,        color: 'text-success',    bg: 'bg-success-bg' },
          { icon: Clock,         label: 'In Progress', value: inProgress,      color: 'text-warning',    bg: 'bg-warning-bg' },
          { icon: AlertTriangle, label: 'Open',        value: pending,         color: 'text-danger',     bg: 'bg-danger-bg' },
          { icon: TrendingUp,    label: 'Resolution %',value: `${resolutionRate}%`, color: 'text-success', bg: 'bg-success-bg' },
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
