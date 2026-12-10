'use client';

import { TrendingUp, Download } from 'lucide-react';

/** Existing report title and JSON export trigger; no format change. */
export function OwnerReportsBusinessIntelligenceHeader({ handleExport }: { handleExport: () => void }) {
  return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-primary flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#2D7D9A]" /> Reports & Business Intelligence
          </h1>
          <p className="text-sm text-secondary mt-1">Complete analytics, KPIs, and predictive insights for your PG business.</p>
        </div>
        <button data-testid="owner_reports_business_intelligence-header-export" onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 bg-[#2D7D9A] text-white rounded-lg text-sm font-semibold hover:bg-[#1a6680] transition-colors shadow-md">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>
  );
}
