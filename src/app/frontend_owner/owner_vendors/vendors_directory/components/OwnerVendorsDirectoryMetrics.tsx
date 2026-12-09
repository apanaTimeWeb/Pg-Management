import { Calculator, IndianRupee } from 'lucide-react';

/** Search-scoped vendor metrics; values computed by the owning directory. */
export function OwnerVendorsDirectoryMetrics({ activeCount, pendingDues }: { activeCount: number; pendingDues: number }) {
  return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-secondary uppercase">Active Vendors</p>
            <h3 className="text-xl font-black text-primary">{activeCount}</h3>
          </div>
        </div>
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-lg bg-red-100 text-red-600">
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-secondary uppercase">Total Pending Dues</p>
            <h3 className="text-xl font-black text-red-600">₹ {pendingDues.toLocaleString('en-IN')}</h3>
          </div>
        </div>
      </div>
  );
}
