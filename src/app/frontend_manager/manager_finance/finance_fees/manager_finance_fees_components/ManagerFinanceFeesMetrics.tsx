import { IndianRupee, AlertTriangle, CalendarClock } from 'lucide-react';
import type { StudentFee } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
export function ManagerFinanceFeesMetrics({ fees }: { fees: StudentFee[] }) {
  const pending = fees.filter(f => f.status !== 'Paid').reduce((sum,f) => sum + f.details.rent,0);
  const overdue = fees.filter(f => f.status === 'Overdue').reduce((sum,f) => sum + f.details.rent,0);
  return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <div className="bg-card p-4 rounded-2xl border border-border shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-secondary uppercase tracking-wider">Today&apos;s Collection</p>
            <h3 className="text-xl font-black text-green-600 mt-1">—</h3>
          </div>
          <div className="p-3 bg-green-50 rounded-xl text-green-600"><IndianRupee className="w-5 h-5"/></div>
        </div>
        <div className="bg-card p-4 rounded-2xl border border-border shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-secondary uppercase tracking-wider">Total Pending</p>
            <h3 className="text-xl font-black text-orange-600 mt-1">₹ {pending.toLocaleString('en-IN')}</h3>
          </div>
          <div className="p-3 bg-orange-50 rounded-xl text-orange-600"><AlertTriangle className="w-5 h-5"/></div>
        </div>
        <div className="bg-card p-4 rounded-2xl border border-red-200 dark:border-red-900/50 shadow-sm flex items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-red-100/50 dark:bg-red-950/30 rounded-bl-full -mr-4 -mt-4"></div>
          <div>
            <p className="text-xs font-bold text-red-600 uppercase tracking-wider">Total Overdue</p>
            <h3 className="text-xl font-black text-red-600 mt-1">₹ {overdue.toLocaleString('en-IN')}</h3>
          </div>
          <div className="p-3 bg-red-100 dark:bg-red-950/40 rounded-xl text-red-600 relative z-10"><CalendarClock className="w-5 h-5"/></div>
        </div>
        <div className="bg-card p-4 rounded-2xl border border-border shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-secondary uppercase tracking-wider">Upcoming Dues</p>
            <h3 className="text-xl font-black text-blue-600 mt-1">—</h3>
          </div>
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><CalendarClock className="w-5 h-5"/></div>
        </div>
      </div>);
}
