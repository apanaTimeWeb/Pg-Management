/** Original static Income Sources, Major Expenses and Deposits & Refunds cards. */
export function OwnerReportsAnalyticsFinancialBreakdown() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-page border border-border/50 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-secondary mb-3 border-b border-border pb-2">Income Sources</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Rent</span><span className="font-bold">₹12,00,000</span></div>
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Late Fines</span><span className="font-bold">₹15,000</span></div>
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Food/Mess Extras</span><span className="font-bold">₹2,35,000</span></div>
                </div>
              </div>
              <div className="bg-page border border-border/50 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-secondary mb-3 border-b border-border pb-2">Major Expenses</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Groceries/Food</span><span className="font-bold">₹2,10,000</span></div>
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Electricity</span><span className="font-bold">₹85,000</span></div>
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Staff Salary</span><span className="font-bold">₹1,20,000</span></div>
                </div>
              </div>
              <div className="bg-page border border-border/50 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-secondary mb-3 border-b border-border pb-2">Deposits & Refunds</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Total Deposits Held</span><span className="font-bold">₹5,20,000</span></div>
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Refunds Processed</span><span className="font-bold">₹40,000</span></div>
                  <div className="flex justify-between items-center"><span className="text-sm font-semibold text-secondary">Pending Refunds</span><span className="font-bold text-red-500">₹10,000</span></div>
                </div>
              </div>
            </div>
  );
}
