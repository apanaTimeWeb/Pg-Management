import type { OwnerAuditActivity } from '../owner_audit_logs_types/OwnerAuditLogsTypes';
import { OwnerAuditLogsActionIcon } from './OwnerAuditLogsActionIcon';
import { OwnerAuditLogsStatusBadge } from './OwnerAuditLogsStatusBadge';

/** Mobile card retains original accent expression, record fields and layout. */
export function OwnerAuditLogsCard({ activity }: { activity: OwnerAuditActivity }) {
  return (
          <div data-testid={`owner_audit_logs-card-${activity.id}`} className="bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex flex-col gap-3 relative overflow-hidden">
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${activity.bg.replace('bg-', 'bg-').replace('-50', '-400')}`} />
            
            <div className="flex justify-between items-start pl-2">
              <div className="flex items-center gap-3">
                <OwnerAuditLogsActionIcon activity={activity} mobile />
                <div>
                  <h3 className="font-bold text-primary text-sm">{activity.action}</h3>
                  <p className="text-xs font-semibold text-[#F5A623]">{activity.module}</p>
                </div>
              </div>
              <div>
                <OwnerAuditLogsStatusBadge status={activity.status} />
              </div>
            </div>

            <div className="pl-2 pt-2 border-t border-gray-50">
              <p className="text-sm text-secondary font-medium mb-1"><span className="text-gray-400">Record:</span> {activity.record}</p>
              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold text-secondary">
                    {activity.who.charAt(0)}
                  </div>
                  <span className="text-xs font-bold text-secondary">{activity.who}</span>
                </div>
                <span className="text-xs font-semibold text-gray-400">{activity.date}</span>
              </div>
            </div>
          </div>
  );
}
