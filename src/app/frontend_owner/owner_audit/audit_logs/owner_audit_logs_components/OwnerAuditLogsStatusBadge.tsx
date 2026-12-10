import { CheckCircle2, XCircle, AlertCircle, ShieldAlert } from 'lucide-react';

/** Existing four status variants and fallback, without adding verification behavior. */
export function OwnerAuditLogsStatusBadge({ status }: { status: string }) {
    switch (status) {
      case 'Success':
        return <span data-testid="owner_audit_logs-status-success" className="px-2.5 py-1 text-xs font-bold rounded-full bg-green-100 text-green-700 border border-green-200 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Success</span>;
      case 'Failed':
        return <span data-testid="owner_audit_logs-status-failed" className="px-2.5 py-1 text-xs font-bold rounded-full bg-red-100 text-red-700 border border-red-200 flex items-center gap-1"><XCircle className="w-3 h-3"/> Failed</span>;
      case 'Warning':
        return <span data-testid="owner_audit_logs-status-warning" className="px-2.5 py-1 text-xs font-bold rounded-full bg-yellow-100 text-yellow-700 border border-yellow-200 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> Warning</span>;
      case 'Important':
        return <span data-testid="owner_audit_logs-status-important" className="px-2.5 py-1 text-xs font-bold rounded-full bg-purple-100 text-purple-700 border border-purple-200 flex items-center gap-1"><ShieldAlert className="w-3 h-3"/> Important</span>;
      default:
        return <span data-testid="owner_audit_logs-status-unknown" className="px-2.5 py-1 text-xs font-bold rounded-full bg-[var(--bg-overlay)] text-secondary border border-border">{status}</span>;
    }
}
