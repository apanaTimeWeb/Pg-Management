import { CheckCircle2 } from 'lucide-react';

/** Original static kitchen insights and notice; these are not calculated metrics or verified synchronization. */
export function OwnerFoodMenuInsights() {
  return (
          <div className="xl:col-span-4 2xl:col-span-3 space-y-6">
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" /> Kitchen Insights
              </h3>
              <div className="space-y-4">
                <div className="bg-success-bg p-4 rounded-lg border border-[rgba(16,185,129,0.2)]">
                  <div className="text-xs text-success font-bold uppercase tracking-wider mb-1">Active Meal Subscribers</div>
                  <div className="text-2xl font-black text-primary">84<span className="text-sm font-medium text-secondary ml-1">/ 100</span></div>
                </div>
                
                <div className="p-4 rounded-lg border border-border">
                  <div className="text-xs text-secondary font-bold uppercase tracking-wider mb-1">Est. Monthly Cost</div>
                  <div className="text-xl font-bold text-primary">₹1,24,000</div>
                </div>

                <div className="p-4 rounded-lg border border-border">
                  <div className="text-xs text-secondary font-bold uppercase tracking-wider mb-1">Kitchen Staff</div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-8 h-8 rounded-full bg-[#2D7D9A]/20 flex items-center justify-center text-[#2D7D9A] font-bold text-xs">SK</div>
                    <div className="text-sm font-medium text-primary">Suresh (Head Cook)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[var(--primary)] to-indigo-900 rounded-xl p-6 shadow-md text-white">
              <h3 className="text-sm font-bold text-white/90 uppercase tracking-widest mb-3">Notice</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Changes to the menu will instantly reflect on the Manager App and Student App for this PG branch. 
              </p>
            </div>
          </div>
  );
}
