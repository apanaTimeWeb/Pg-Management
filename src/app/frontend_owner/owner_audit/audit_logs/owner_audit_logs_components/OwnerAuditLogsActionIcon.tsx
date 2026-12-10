import type { OwnerAuditActivity } from '../owner_audit_logs_types/OwnerAuditLogsTypes';

/** Original desktop/mobile icon classes; no action handlers. */
export function OwnerAuditLogsActionIcon({ activity, mobile = false }: { activity: OwnerAuditActivity; mobile?: boolean }) {
  return (
    <div className={`${mobile ? 'p-2.5' : 'p-2'} rounded-xl ${activity.bg} ${activity.color} border ${activity.border}`}>
      <activity.icon className={mobile ? 'w-5 h-5' : 'w-4 h-4'} />
    </div>
  );
}
