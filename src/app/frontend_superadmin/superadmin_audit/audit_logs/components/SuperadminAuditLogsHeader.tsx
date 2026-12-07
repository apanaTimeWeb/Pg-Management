// @ts-nocheck
// RESPONSIBILITY: Renders the SuperadminAuditLogsHeader component.
import React from 'react';

import type { SuperadminAuditLogsHeaderProps } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/types/SuperadminAuditLogs.types';

export const SuperadminAuditLogsHeader: React.FC<SuperadminAuditLogsHeaderProps> = () => {
  return (
    <div className="border-b border-border pb-6">
      <h1 className="text-3xl font-bold tracking-tight text-primary">System Audit Logs</h1>
      <p className="text-secondary text-sm mt-1">Chronological record of critical system actions.</p>
    </div>
  );
};
