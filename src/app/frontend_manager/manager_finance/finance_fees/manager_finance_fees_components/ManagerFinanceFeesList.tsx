'use client';
import { Search } from 'lucide-react';
import type { StudentFee, ManagerFinanceFilter } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
import { MANAGER_FINANCE_FEES_FILTERS } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_constants/ManagerFinanceFeesConstants';
import { getStatusColor, calculateBalance } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_utils/ManagerFinanceFeesUtils';
export function ManagerFinanceFeesList({ filteredFees, selectedFee, setSelectedFee, filterStatus, setFilterStatus, searchTerm, setSearchTerm }: { filteredFees: StudentFee[]; selectedFee: StudentFee | null; setSelectedFee: (f: StudentFee) => void; filterStatus: ManagerFinanceFilter; setFilterStatus: (f: ManagerFinanceFilter) => void; searchTerm: string; setSearchTerm: (s: string) => void }) {
return (
          <div className="lg:w-1/3 border-r border-border/50 flex flex-col min-h-0">
            <div className="p-4 border-b border-border/50 bg-page/10 shrink-0 space-y-3">
              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                {MANAGER_FINANCE_FEES_FILTERS.map(({value, label}) => (
                  <button 
                    key={value}
                    onClick={() => setFilterStatus(value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                      filterStatus === value 
                        ? 'bg-indigo-600 text-white border-indigo-600' 
                        : 'bg-card text-secondary border-border/60 hover:border-indigo-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
                <input 
                  type="text" 
                  aria-label="Search student or room" placeholder="Search student or room..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredFees.length === 0 && <p className="p-4 text-center text-secondary">No matching invoices in the available source.</p>}
              {filteredFees.map(f => {
                const bal = calculateBalance(f.details);
                return (
                  <div 
                    key={f.id}
                    role="button" tabIndex={0} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedFee(f); } }} onClick={() => setSelectedFee(f)}
                    className={`p-3 rounded-xl cursor-pointer transition-all focus-visible:ring-2 focus-visible:ring-border-focus ${
                      selectedFee?.id === f.id 
                        ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                        : 'bg-transparent border border-transparent hover:bg-page/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-primary truncate">{f.student}</h4>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${getStatusColor(f.status)}`}>
                        {f.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-[11px] text-secondary truncate">Rm {f.room} • Due: {f.dueDate}</p>
                      <p className={`text-xs font-black ${bal > 0 ? (f.status === 'Overdue' ? 'text-red-600' : 'text-orange-600') : 'text-green-600'}`}>
                        {bal > 0 ? `₹ ${bal.toLocaleString()} Due` : 'Cleared'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>);
}
