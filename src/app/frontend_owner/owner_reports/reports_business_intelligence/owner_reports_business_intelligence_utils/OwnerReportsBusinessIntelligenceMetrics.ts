import type { OwnerReportsBIData, OwnerReportsBIMetrics } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Existing aggregate calculations, including exact status case, empty denominators and rounding. */
export function calculateOwnerReportsBIMetrics({ beds, invoices, expenses, complaints }: OwnerReportsBIData): OwnerReportsBIMetrics {
  const totalBeds = beds.length;
  const occupiedBeds = beds.filter(b => b.status === 'Occupied').length;
  const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;
  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const pendingRevenue = invoices.filter(i => i.status !== 'Paid').reduce((s, i) => s + i.amount, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  const profitMargin = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;
  const totalComplaints = complaints.length;
  const resolvedComplaints = complaints.filter(c => c.status === 'resolved').length;
  const resolutionRate = totalComplaints > 0 ? Math.round((resolvedComplaints / totalComplaints) * 100) : 0;
  const collectionEfficiency = invoices.length > 0
    ? Math.round((invoices.filter(i => i.status === 'Paid').length / invoices.length) * 100) : 0;
  return { totalBeds, occupiedBeds, occupancyRate, totalRevenue, pendingRevenue, totalExpenses, netProfit, profitMargin, totalComplaints, resolvedComplaints, resolutionRate, collectionEfficiency };
}
