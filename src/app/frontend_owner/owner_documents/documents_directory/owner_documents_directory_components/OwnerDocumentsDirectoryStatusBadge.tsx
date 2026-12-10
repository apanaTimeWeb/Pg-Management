import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export function OwnerDocumentsDirectoryStatusBadge({ status }: { status: string }) {
    switch (status) {
      case 'Verified':
        return <span data-testid="owner_documents_directory-statusbadge-verified" className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-green-100 text-green-700 border border-green-200 flex items-center gap-1 w-max"><CheckCircle2 className="w-3 h-3"/> Verified</span>;
      case 'Pending':
        return <span data-testid="owner_documents_directory-statusbadge-pending" className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-yellow-100 text-yellow-700 border border-yellow-200 flex items-center gap-1 w-max"><Clock className="w-3 h-3"/> Pending Approval</span>;
      case 'Expired':
        return <span data-testid="owner_documents_directory-statusbadge-expired" className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-red-100 text-red-700 border border-red-200 flex items-center gap-1 w-max"><AlertCircle className="w-3 h-3"/> Expired</span>;
      default:
        return <span data-testid="owner_documents_directory-statusbadge-unknown" className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[var(--bg-overlay)] text-secondary border border-border w-max">{status}</span>;
    }
  }
