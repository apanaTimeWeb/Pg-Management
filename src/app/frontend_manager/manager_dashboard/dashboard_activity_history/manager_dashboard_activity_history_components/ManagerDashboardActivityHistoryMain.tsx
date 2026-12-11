'use client';

import { useState } from 'react';
import { History, Download } from 'lucide-react';
import { auditLogs } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_mocks/manager_dashboard_activity_history_fixtures/manager_dashboard_activity_history.fixtures';
import { filterActivityHistory } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_utils/ManagerDashboardActivityHistoryUtils';
import { ManagerDashboardActivityHistoryToolbar } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_components/ManagerDashboardActivityHistoryToolbar';
import { ManagerDashboardActivityHistoryTable } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_components/ManagerDashboardActivityHistoryTable';



export default function ManagerActivityHistoryMain() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterModule, setFilterModule] = useState('All');

  const filteredLogs = filterActivityHistory(auditLogs, searchTerm, filterModule);

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <History className="w-6 h-6"/>
            </div>
            Activity History (Audit Log)
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Immutable record of all actions performed by you.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-border/50 text-secondary hover:text-primary hover:bg-page px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all">
            <Download className="w-4 h-4" /> Export Log
          </button>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border border-border/60 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        
        <ManagerDashboardActivityHistoryToolbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} filterModule={filterModule} setFilterModule={setFilterModule} />
        <ManagerDashboardActivityHistoryTable filteredLogs={filteredLogs} />

        {/* Pagination Footer */}
        <div className="p-4 border-t border-border/50 bg-page/30 flex items-center justify-between text-sm text-secondary font-medium">
          <div>Showing 1 to {filteredLogs.length} of {filteredLogs.length} entries</div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-card border border-border rounded-lg hover:bg-page transition-colors disabled:opacity-50">Previous</button>
            <button className="px-3 py-1.5 bg-card border border-border rounded-lg hover:bg-page transition-colors disabled:opacity-50">Next</button>
          </div>
        </div>

      </div>
      
    </div>
  );
}
