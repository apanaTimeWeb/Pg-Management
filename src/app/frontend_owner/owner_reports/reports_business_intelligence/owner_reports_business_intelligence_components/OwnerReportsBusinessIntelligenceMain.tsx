'use client';

import { useOwnerReportsBusinessIntelligence } from '../owner_reports_business_intelligence_hooks/useOwnerReportsBusinessIntelligence';
import { calculateOwnerReportsBIMetrics } from '../owner_reports_business_intelligence_utils/OwnerReportsBusinessIntelligenceMetrics';
import { buildOwnerReportsBICharts } from '../owner_reports_business_intelligence_utils/OwnerReportsBusinessIntelligenceCharts';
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
  const { occupancyRate, totalRevenue, netProfit, profitMargin } = metrics;
  const { students } = data;
  const handleExport = () => {
    const data = { occupancyRate, totalRevenue, netProfit, profitMargin, totalStudents: students.length, generatedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `pg_report_${new Date().toISOString().split('T')[0]}.json`; a.click();
  };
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
