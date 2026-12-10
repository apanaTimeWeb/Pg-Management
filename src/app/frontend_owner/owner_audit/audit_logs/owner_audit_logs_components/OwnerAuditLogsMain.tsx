'use client';

import { useOwnerAuditLogs } from '../owner_audit_logs_hooks/useOwnerAuditLogs';
import { OwnerAuditLogsHeader } from './OwnerAuditLogsHeader';
import { OwnerAuditLogsFilters } from './OwnerAuditLogsFilters';
import { OwnerAuditLogsTable } from './OwnerAuditLogsTable';
import { OwnerAuditLogsCards } from './OwnerAuditLogsCards';
import { OwnerAuditLogsPagination } from './OwnerAuditLogsPagination';

/** Compose the existing local-only audit viewer; no storage reader or logging pipeline. */
export default function OwnerAuditLogsMain() {
  const { searchTerm, setSearchTerm, filterModule, setFilterModule, filteredActivities } = useOwnerAuditLogs();
  return (
    <div className="w-full space-y-6">
      <OwnerAuditLogsHeader />
      <OwnerAuditLogsFilters searchTerm={searchTerm} setSearchTerm={setSearchTerm} filterModule={filterModule} setFilterModule={setFilterModule} />
      <OwnerAuditLogsTable filteredActivities={filteredActivities} />
      <OwnerAuditLogsCards filteredActivities={filteredActivities} />
      <OwnerAuditLogsPagination count={filteredActivities.length} />
    </div>
  );
}
