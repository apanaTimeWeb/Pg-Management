import { History } from 'lucide-react';
import type { OwnerAuditActivity } from '../owner_audit_logs_types/OwnerAuditLogsTypes';
import { OwnerAuditLogsCard } from './OwnerAuditLogsCard';

/** Original mobile/tablet list and separate empty state. */
export function OwnerAuditLogsCards({ filteredActivities }: { filteredActivities: OwnerAuditActivity[] }) {
  return (
      <div className="lg:hidden space-y-4">
        {filteredActivities.map((activity) => (
          <OwnerAuditLogsCard key={activity.id} activity={activity} />
        ))}
        
        {filteredActivities.length === 0 && (
          <div data-testid="owner_audit_logs-cards-empty" className="bg-card p-8 rounded-2xl border border-border/50 flex flex-col items-center text-center">
            <History className="w-10 h-10 text-gray-300 mb-3" />
            <h3 className="text-md font-bold text-primary">No activities found</h3>
          </div>
        )}
      </div>
  );
}
