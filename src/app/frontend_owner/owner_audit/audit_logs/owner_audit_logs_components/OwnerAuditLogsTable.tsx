import { History } from 'lucide-react';
import type { OwnerAuditActivity } from '../owner_audit_logs_types/OwnerAuditLogsTypes';
import { OwnerAuditLogsActionIcon } from './OwnerAuditLogsActionIcon';
import { OwnerAuditLogsStatusBadge } from './OwnerAuditLogsStatusBadge';

/** Desktop table preserves columns, original row data and detailed empty state. */
export function OwnerAuditLogsTable({ filteredActivities }: { filteredActivities: OwnerAuditActivity[] }) {
  return (
      <div className="hidden lg:block bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-page border-b border-border/50 text-[var(--text-disabled)] text-xs uppercase tracking-wider font-bold">
                <th className="p-4">Action</th>
                <th className="p-4">Who (User)</th>
                <th className="p-4">Module</th>
                <th className="p-4">Record Details</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredActivities.map((activity) => (
                <tr data-testid={`owner_audit_logs-table-row-${activity.id}`} key={activity.id} className="hover:bg-page/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <OwnerAuditLogsActionIcon activity={activity} />
                      <span className="font-bold text-primary text-sm">{activity.action}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-secondary text-sm">{activity.who}</span>
                      <span className="text-xs text-gray-400 font-semibold">{activity.role}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-semibold text-secondary bg-[var(--bg-overlay)] px-2.5 py-1 rounded-lg">
                      {activity.module}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-secondary font-medium">{activity.record}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-semibold text-[var(--text-disabled)]">{activity.date}</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <OwnerAuditLogsStatusBadge status={activity.status} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredActivities.length === 0 && (
          <div data-testid="owner_audit_logs-table-empty" className="p-12 flex flex-col items-center justify-center text-center">
            <History className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-primary mb-1">No activities found</h3>
            <p className="text-[var(--text-disabled)]">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>
  );
}
