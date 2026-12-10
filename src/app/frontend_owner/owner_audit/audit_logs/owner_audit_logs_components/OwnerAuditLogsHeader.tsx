import { History, RefreshCcw, Download } from 'lucide-react';

/** Existing header and inert refresh/CSV controls. */
export function OwnerAuditLogsHeader() {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <History className="w-7 h-7 text-[#F5A623]" />
            Activity & Audit Logs
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Track all system activities, module updates, and security events in real-time.</p>
        </div>
        <div className="flex items-center gap-3">
          <button data-testid="owner_audit_logs-header-refresh" className="flex items-center gap-2 bg-card border border-border hover:bg-page text-secondary px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-colors">
            <RefreshCcw className="w-4 h-4" /> Refresh
          </button>
          <button data-testid="owner_audit_logs-header-export" className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>
  );
}
