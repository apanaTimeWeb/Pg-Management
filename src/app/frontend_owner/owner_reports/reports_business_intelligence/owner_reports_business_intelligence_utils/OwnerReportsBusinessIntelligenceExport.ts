import type { OwnerReportsBIMetrics, BIStudent } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Original browser JSON download: same payload fields, two ISO date reads and click behavior. */
export function exportOwnerReportsBI(metrics: OwnerReportsBIMetrics, students: BIStudent[]) {
  const { occupancyRate, totalRevenue, netProfit, profitMargin } = metrics;
    const data = { occupancyRate, totalRevenue, netProfit, profitMargin, totalStudents: students.length, generatedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `pg_report_${new Date().toISOString().split('T')[0]}.json`; a.click();
}
