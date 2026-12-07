// RESPONSIBILITY: Renders the SuperadminAuditLogsTimeline component.
import React from 'react';
import { Shield, Clock } from 'lucide-react';

import { Pagination } from '@/components/ui/Pagination';

import type { SuperadminAuditLogsTimelineProps } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/types/superadmin_audit_logs.types';

export const SuperadminAuditLogsTimeline: React.FC<SuperadminAuditLogsTimelineProps> = ({ logs, currentPage, totalPages, setCurrentPage }) => {
  return (
    <>
      <div className="overflow-x-auto p-4 sm:p-6">
        <div className="relative border-l border-border ml-3 space-y-8 pb-8">
          {logs.length === 0 && <div className="pl-6 text-text-secondary">No logs found.</div>}
          
          {logs.map(log => (
            <div key={log.id} className="relative pl-8">
              <span className="absolute -left-[17px] top-1 bg-card border-[3px] border-primary w-[32px] h-[32px] rounded-full flex items-center justify-center shadow-sm">
                <Shield className="w-4 h-4 text-text-primary" />
              </span>
              <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md hover:border-border-focus motion-safe:transition-all">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-bold text-primary text-sm">
                    {log.action ? log.action.replace(/_/g, ' ') : 'Unknown Action'}
                  </div>
                  <div className="text-[11px] text-text-secondary flex items-center gap-1">
                    <Clock className="w-3 h-3"/> {new Date(log.createdAt).toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="text-sm text-text-secondary">
                  {log.details || log.entity || ''}
                </div>
                <div className="mt-3 text-[11px] text-text-disabled font-mono">
                  Actor: {log.actorId} | Target: {log.targetId || log.entityId || 'N/A'} | Ref: {log.id}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {totalPages > 1 && (
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={setCurrentPage} 
        />
      )}
    </>
  );
};
