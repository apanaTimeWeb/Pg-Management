// Source-backed preview data shapes; no API, authorization or production KPI guarantee.
import type { LucideIcon } from 'lucide-react';
export interface SuperadminDashboardOverviewPreviewInput {
  mainWidgets?: readonly { title: string; value: string; icon: LucideIcon; color: string; bg: string; trend: string }[];
  subWidgets?: readonly { title: string; value: string; label: string; alert?: boolean }[];
  revenueWidgets?: readonly { title: string; value: string; label: string; color: string }[];
}
