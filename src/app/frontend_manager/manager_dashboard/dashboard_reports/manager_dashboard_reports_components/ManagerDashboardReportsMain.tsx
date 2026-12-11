'use client';

import { useState } from 'react';
import { BarChart3, Download, FileText, FileSpreadsheet, FileIcon, Filter, Search } from 'lucide-react';

import type { ReportCategory } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/manager_dashboard_reports_types/ManagerDashboardReportsTypes';
import { ManagerDashboardReportsCategories } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/manager_dashboard_reports_components/ManagerDashboardReportsCategories';
import { ManagerDashboardReportsMetrics } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/manager_dashboard_reports_components/ManagerDashboardReportsMetrics';

export default function ManagerReportsMain() {
  const [activeCategory, setActiveCategory] = useState<ReportCategory>('Students');

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <BarChart3 className="w-6 h-6"/>
            </div>
            Operational Reports
          </h1>
          <p className="text-disabled text-sm mt-1 font-medium">Generate and export day-to-day operational reports.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex bg-page p-1 rounded-xl border border-border/60">
            <button className="flex items-center gap-2 bg-card text-primary px-4 py-2 rounded-lg text-sm font-bold shadow-sm border border-border/40">
              <FileText className="w-4 h-4 text-red-500" /> PDF
            </button>
            <button className="flex items-center gap-2 text-secondary hover:text-primary hover:bg-card/70 px-4 py-2 rounded-lg text-sm font-bold transition-all">
              <FileSpreadsheet className="w-4 h-4 text-green-600" /> Excel
            </button>
            <button className="flex items-center gap-2 text-secondary hover:text-primary hover:bg-card/70 px-4 py-2 rounded-lg text-sm font-bold transition-all">
              <FileIcon className="w-4 h-4 text-blue-500" /> CSV
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        <ManagerDashboardReportsCategories activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-6">
          
          <ManagerDashboardReportsMetrics activeCategory={activeCategory} />

          {/* Report Data Table area */}
          <div className="bg-card border border-border/60 rounded-2xl shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 delay-100">
            <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page/30">
              <h3 className="font-bold text-primary flex items-center gap-2">
                Detailed {activeCategory} Data
              </h3>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
                  <input aria-label="Search in report..." 
                    type="text" 
                    placeholder="Search in report..." 
                    className="pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500 w-full sm:w-auto"
                  />
                </div>
                <button aria-label="Filter options" className="p-2 border border-border rounded-lg text-secondary hover:text-primary hover:bg-page transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="p-8 text-center min-h-[300px] flex flex-col items-center justify-center bg-gray-50/30">
              <div className="w-16 h-16 bg-card border border-border rounded-2xl flex items-center justify-center mb-4 shadow-sm rotate-3">
                <BarChart3 className="w-8 h-8 text-indigo-400 -rotate-3" />
              </div>
              <h4 className="text-lg font-bold text-primary mb-1">{activeCategory} Data Table</h4>
              <p className="text-sm text-secondary max-w-md mx-auto mb-6">
                Detailed tabular data for {activeCategory.toLowerCase()} will be generated here. Use the export options above to download the full report.
              </p>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2">
                <Download className="w-4 h-4" /> Generate Report
              </button>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
