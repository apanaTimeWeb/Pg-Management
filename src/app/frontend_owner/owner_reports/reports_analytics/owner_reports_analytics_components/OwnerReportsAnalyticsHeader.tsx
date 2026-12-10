'use client';

import { TrendingUp, Download, ChevronDown, FileText, FileSpreadsheet } from 'lucide-react';

/** Owns the original export menu presentation; PDF, Excel and CSV remain inert controls. */
export function OwnerReportsAnalyticsHeader({ isExportMenuOpen, toggleExportMenu }: { isExportMenuOpen: boolean; toggleExportMenu: () => void }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <TrendingUp className="w-7 h-7 text-[#F5A623]" />
            Reports & Analytics
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Make data-driven decisions with real-time PG performance insights.</p>
        </div>
        
        {/* Export Buttons */}
        <div className="relative">
          <button 
            data-testid="owner_reports_analytics-header-export" onClick={toggleExportMenu}
            className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors w-full md:w-auto justify-center"
          >
            <Download className="w-4 h-4" /> Export Report <ChevronDown className="w-4 h-4" />
          </button>
          
          {isExportMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border/50 rounded-xl shadow-xl z-20 overflow-hidden">
              <button data-testid="owner_reports_analytics-header-pdf" className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors border-b border-gray-50">
                <FileText className="w-4 h-4" /> Export as PDF
              </button>
              <button data-testid="owner_reports_analytics-header-excel" className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-green-600 hover:bg-green-50 transition-colors border-b border-gray-50">
                <FileSpreadsheet className="w-4 h-4" /> Export as Excel
              </button>
              <button data-testid="owner_reports_analytics-header-csv" className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-secondary hover:bg-page transition-colors">
                <FileText className="w-4 h-4" /> Export as CSV
              </button>
            </div>
          )}
        </div>
      </div>
  );
}
