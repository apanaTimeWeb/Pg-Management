'use client';

import { useOwnerReportsAnalytics } from '../owner_reports_analytics_hooks/useOwnerReportsAnalytics';
import { OwnerReportsAnalyticsHeader } from './OwnerReportsAnalyticsHeader';
import { OwnerReportsAnalyticsTabs } from './OwnerReportsAnalyticsTabs';
import { OwnerReportsAnalyticsOccupancy } from './OwnerReportsAnalyticsOccupancy';
import { OwnerReportsAnalyticsFinancial } from './OwnerReportsAnalyticsFinancial';
import { OwnerReportsAnalyticsStudent } from './OwnerReportsAnalyticsStudent';
import { OwnerReportsAnalyticsMess } from './OwnerReportsAnalyticsMess';
import { OwnerReportsAnalyticsComplaints } from './OwnerReportsAnalyticsComplaints';
import { OwnerReportsAnalyticsPlaceholder } from './OwnerReportsAnalyticsPlaceholder';

/** Composes the original sample reports without reading live financial or BI state. */
export default function OwnerReportsAnalyticsMain() {
  const { activeTab, setActiveTab, isExportMenuOpen, toggleExportMenu } = useOwnerReportsAnalytics();
  return (
    <div className="w-full space-y-6">
      <OwnerReportsAnalyticsHeader isExportMenuOpen={isExportMenuOpen} toggleExportMenu={toggleExportMenu} />
      <div className="flex flex-col xl:flex-row gap-6">
        <OwnerReportsAnalyticsTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1">
          {activeTab === 'occupancy' && <OwnerReportsAnalyticsOccupancy />}
          {activeTab === 'financial' && <OwnerReportsAnalyticsFinancial />}
          {activeTab === 'student' && <OwnerReportsAnalyticsStudent />}
          {activeTab === 'mess' && <OwnerReportsAnalyticsMess />}
          {activeTab === 'complaints' && <OwnerReportsAnalyticsComplaints />}
          {(activeTab === 'attendance' || activeTab === 'inventory') && <OwnerReportsAnalyticsPlaceholder activeTab={activeTab} />}
        </div>
      </div>
    </div>
  );
}
