'use client';

import type { OwnerReportsAnalyticsTab } from '../owner_reports_analytics_types/OwnerReportsAnalyticsTypes';
import { REPORT_TABS } from '../owner_reports_analytics_constants/OwnerReportsAnalyticsConstants';

/** Original seven-tab selector; selection does not reset export-menu state. */
export function OwnerReportsAnalyticsTabs({ activeTab, setActiveTab }: { activeTab: OwnerReportsAnalyticsTab; setActiveTab: (tab: OwnerReportsAnalyticsTab) => void }) {
  return (
    <div className="xl:w-64 shrink-0 flex flex-row xl:flex-col gap-2 overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
          {REPORT_TABS.map(tab => (
            <button
              key={tab.id}
              data-testid={`owner_reports_analytics-tabs-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-bold text-sm shrink-0 xl:w-full ${
                activeTab === tab.id
                  ? 'bg-card text-primary shadow-md border-l-4 xl:border-l-4 xl:border-b-0 border-b-4 border-[#F5A623]'
                  : 'bg-card/50 text-[var(--text-disabled)] hover:bg-card hover:text-secondary border-l-4 xl:border-l-4 xl:border-b-0 border-b-4 border-transparent'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? tab.bg : 'bg-[var(--bg-overlay)]'}`}>
                <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? tab.color : 'text-gray-400'}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>
  );
}
