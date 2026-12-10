/** Original static pagination placeholder, including disabled Prev and 100+ total. */
export function OwnerAuditLogsPagination({ count }: { count: number }) {
  return (
      <div className="flex items-center justify-between bg-card px-4 py-3 border border-border/50 rounded-xl shadow-sm">
        <span className="text-sm text-[var(--text-disabled)] font-medium">Showing <span className="font-bold text-primary">1</span> to <span className="font-bold text-primary">{count}</span> of <span className="font-bold text-primary">100+</span> entries</span>
        <div className="flex items-center gap-2">
          <button data-testid="owner_audit_logs-pagination-previous" className="px-3 py-1.5 border border-border rounded-lg text-sm font-semibold text-secondary hover:bg-page disabled:opacity-50" disabled>Prev</button>
          <button data-testid="owner_audit_logs-pagination-page-1" className="px-3 py-1.5 bg-[#F5A623] text-white rounded-lg text-sm font-semibold">1</button>
          <button data-testid="owner_audit_logs-pagination-page-2" className="px-3 py-1.5 border border-border rounded-lg text-sm font-semibold text-secondary hover:bg-page">2</button>
          <button data-testid="owner_audit_logs-pagination-next" className="px-3 py-1.5 border border-border rounded-lg text-sm font-semibold text-secondary hover:bg-page">Next</button>
        </div>
      </div>
  );
}
