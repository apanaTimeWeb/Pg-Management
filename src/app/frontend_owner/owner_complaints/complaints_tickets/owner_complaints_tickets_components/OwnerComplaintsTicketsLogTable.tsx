import { OWNER_COMPLAINTS_TICKETS_LOG_COLUMNS } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_constants/OwnerComplaintsTicketsLogConstants';
import type { OwnerComplaintsTicketsLogRecord } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';

interface OwnerComplaintsTicketsLogTableProps {
  complaints: OwnerComplaintsTicketsLogRecord[];
}

export function OwnerComplaintsTicketsLogTable({ complaints }: OwnerComplaintsTicketsLogTableProps) {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-border">
        <h2 className="text-base font-bold text-primary">Complaint Log ({complaints.length})</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-page border-b border-border">
              {OWNER_COMPLAINTS_TICKETS_LOG_COLUMNS.map(h => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {complaints.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-16 text-secondary">No complaints found.</td></tr>
            ) : complaints.map(c => (
              <tr key={c.id} className="border-b border-border hover:bg-page/50 transition-colors">
                <td className="px-4 py-3">
                  <span className="text-xs font-medium bg-[rgba(45,125,154,0.1)] text-[#2D7D9A] px-2 py-0.5 rounded-full capitalize">{c.category}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium text-primary">{c.title}</div>
                  <div className="text-xs text-secondary line-clamp-1">{c.description}</div>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.priority === 'high' ? 'text-danger bg-danger-bg' : c.priority === 'medium' ? 'text-warning bg-warning-bg' : 'text-success bg-success-bg'}`}>
                    {c.priority?.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.status === 'resolved' ? 'text-success bg-success-bg' : c.status === 'in_progress' ? 'text-warning bg-warning-bg' : 'text-danger bg-danger-bg'}`}>
                    {c.status?.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-secondary">{new Date(c.createdAt).toLocaleDateString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
