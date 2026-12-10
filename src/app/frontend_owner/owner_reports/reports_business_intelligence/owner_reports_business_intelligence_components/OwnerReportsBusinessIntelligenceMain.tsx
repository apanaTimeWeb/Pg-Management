'use client';

import { useOwnerReportsBusinessIntelligence } from '../owner_reports_business_intelligence_hooks/useOwnerReportsBusinessIntelligence';
import { calculateOwnerReportsBIMetrics } from '../owner_reports_business_intelligence_utils/OwnerReportsBusinessIntelligenceMetrics';
import { buildOwnerReportsBICharts } from '../owner_reports_business_intelligence_utils/OwnerReportsBusinessIntelligenceCharts';
import { exportOwnerReportsBI } from '../owner_reports_business_intelligence_utils/OwnerReportsBusinessIntelligenceExport';
import { OwnerReportsBusinessIntelligenceHeader } from './OwnerReportsBusinessIntelligenceHeader';
import { OwnerReportsBusinessIntelligenceKpis } from './OwnerReportsBusinessIntelligenceKpis';
import { OwnerReportsBusinessIntelligenceTabs } from './OwnerReportsBusinessIntelligenceTabs';
import { OwnerReportsBusinessIntelligenceOverview } from './OwnerReportsBusinessIntelligenceOverview';
import { OwnerReportsBusinessIntelligenceFinancial } from './OwnerReportsBusinessIntelligenceFinancial';
import { OwnerReportsBusinessIntelligenceStudents } from './OwnerReportsBusinessIntelligenceStudents';
import { OwnerReportsBusinessIntelligenceOperations } from './OwnerReportsBusinessIntelligenceOperations';
import { OwnerReportsBusinessIntelligenceInsights } from './OwnerReportsBusinessIntelligenceInsights';

/** Compose the five existing property-scoped BI views, with original loading and export behavior. */
export function OwnerReportsBusinessIntelligenceMain() {
  const { data, activeTab, setActiveTab, loading } = useOwnerReportsBusinessIntelligence();
  const metrics = calculateOwnerReportsBIMetrics(data);
  const charts = buildOwnerReportsBICharts(data, metrics);
  const handleExport = () => exportOwnerReportsBI(metrics, data.students);
  if (loading) return <div data-testid="owner_reports_business_intelligence-main-loading" className="flex items-center justify-center min-h-[400px]"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <OwnerReportsBusinessIntelligenceHeader handleExport={handleExport} />
      <OwnerReportsBusinessIntelligenceKpis metrics={metrics} />
      <OwnerReportsBusinessIntelligenceTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === 'overview' && <OwnerReportsBusinessIntelligenceOverview data={data} metrics={metrics} charts={charts} />}
      {activeTab === 'financial' && <OwnerReportsBusinessIntelligenceFinancial metrics={metrics} charts={charts} />}
      {activeTab === 'students' && <OwnerReportsBusinessIntelligenceStudents data={data} />}
      {activeTab === 'operations' && <OwnerReportsBusinessIntelligenceOperations data={data} metrics={metrics} charts={charts} />}
      {activeTab === 'bi' && <OwnerReportsBusinessIntelligenceInsights data={data} metrics={metrics} />}
    </div>
  );
}
