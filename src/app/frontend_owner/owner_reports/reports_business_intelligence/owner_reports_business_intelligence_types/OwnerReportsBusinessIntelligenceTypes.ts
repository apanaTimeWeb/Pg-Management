import type { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import type { buildOwnerReportsBICharts } from '../owner_reports_business_intelligence_utils/OwnerReportsBusinessIntelligenceCharts';

/** Local consumed storage shapes only; no validation or backend DTO implied. */
export type ReportTab = 'overview' | 'financial' | 'students' | 'operations' | 'bi';
export interface BIStoredRow { propertyId?: string; isDeleted?: boolean }
export interface BIStudent extends BIStoredRow {
  id: string; userId: string; roomId: string; status: string; rentAmount: number; duesAmount: number;
}
export interface BIInvoice extends BIStoredRow { status: string; amount: number }
export interface BIExpense extends BIStoredRow { category: string; amount: number }
export interface BIComplaint extends BIStoredRow { status: string; category: string }
export interface BIBed extends BIStoredRow { status: string }
export interface BIStaff extends BIStoredRow { status: string }
export interface OwnerReportsBIData {
  properties: ReturnType<typeof useOwnerPropertyContext>['properties'];
  students: BIStudent[];
  invoices: BIInvoice[];
  expenses: BIExpense[];
  complaints: BIComplaint[];
  rooms: BIStoredRow[];
  beds: BIBed[];
  staff: BIStaff[];
}
export interface OwnerReportsBIMetrics {
  totalBeds: number; occupiedBeds: number; occupancyRate: number;
  totalRevenue: number; pendingRevenue: number; totalExpenses: number;
  netProfit: number; profitMargin: number;
  totalComplaints: number; resolvedComplaints: number; resolutionRate: number; collectionEfficiency: number;
}
export type OwnerReportsBICharts = ReturnType<typeof buildOwnerReportsBICharts>;
