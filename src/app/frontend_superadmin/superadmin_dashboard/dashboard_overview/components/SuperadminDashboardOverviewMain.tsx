'use client';
import { SuperadminDashboardOverviewHeader } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/components/SuperadminDashboardOverviewHeader';
import { SuperadminDashboardOverviewPreviewKpiGrid } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/components/SuperadminDashboardOverviewPreviewKpiGrid';
import { SuperadminDashboardOverviewSubscriptionFinancialPanels } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/components/SuperadminDashboardOverviewSubscriptionFinancialPanels';
import { SuperadminDashboardOverviewAlertsHealthPanels } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/components/SuperadminDashboardOverviewAlertsHealthPanels';

import React, { useState } from 'react';
import { Building2, Users, Clock, CheckCircle, XCircle, ShieldCheck } from 'lucide-react';

import type { SuperadminDashboardOverviewPreviewInput } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/contracts/host-stubs';

export function SuperadminDashboardOverviewMain(input: SuperadminDashboardOverviewPreviewInput = {}) {
  const [filterPeriod, setFilterPeriod] = useState('Today');

  // Dummy stats based on user request
  const mainWidgets = input.mainWidgets ?? [
    { title: 'Total PGs', value: '142', icon: Building2, color: 'text-info', bg: 'bg-info-bg', trend: '+12 this month' },
    { title: 'Active PGs', value: '118', icon: CheckCircle, color: 'text-success', bg: 'bg-success-bg', trend: 'Operational' },
    { title: 'Pending PGs', value: '15', icon: Clock, color: 'text-warning', bg: 'bg-warning-bg', trend: 'Awaiting approval' },
    { title: 'Suspended PGs', value: '9', icon: XCircle, color: 'text-danger', bg: 'bg-danger-bg', trend: 'Action required' },
    
    { title: 'Total Admins/Owners', value: '120', icon: ShieldCheck, color: 'text-purple', bg: 'bg-purple-bg', trend: '+8 this month' },
    { title: 'Total Managers', value: '254', icon: Users, color: 'text-text-primary', bg: 'bg-primary-subtle', trend: '+15 this month' },
    { title: 'Total Students', value: '8,420', icon: Users, color: 'text-success', bg: 'bg-success-bg', trend: '+450 this month' },
    { title: 'Total Cooks', value: '180', icon: Users, color: 'text-warning', bg: 'bg-warning-bg', trend: 'Active staff' },
  ];

  const subWidgets: NonNullable<SuperadminDashboardOverviewPreviewInput['subWidgets']> = input.subWidgets ?? [
    { title: 'Active Subs', value: '110', label: 'Subscriptions' },
    { title: 'Trial Subs', value: '8', label: 'In Trial Period' },
    { title: 'Expiring Soon', value: '14', label: 'Next 30 days', alert: true },
    { title: 'Expired', value: '10', label: 'Needs renewal', alert: true },
  ];

  const revenueWidgets = input.revenueWidgets ?? [
    { title: 'Monthly Revenue', value: '₹4,50,000', label: 'Subscription Fees', color: 'text-success' },
    { title: 'Pending Payments', value: '₹45,000', label: 'Due this month', color: 'text-warning' },
    { title: 'Refunds Processed', value: '₹12,500', label: 'This month', color: 'text-danger' },
    { title: 'Outstanding Dues', value: '₹25,000', label: 'Past due', color: 'text-purple' },
  ];

  return (
    <div className="w-full h-full space-y-6 pb-20">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration workspace. Sample values are not live records. Disabled actions require a verified service or completed workflow.</p>
      
      {/* Header Banner */}
      <SuperadminDashboardOverviewHeader filterPeriod={filterPeriod} onPeriodChange={setFilterPeriod} />

{/* Main KPI Grid */}
      <SuperadminDashboardOverviewPreviewKpiGrid mainWidgets={mainWidgets} />

<SuperadminDashboardOverviewSubscriptionFinancialPanels subWidgets={subWidgets} revenueWidgets={revenueWidgets} />

      <SuperadminDashboardOverviewAlertsHealthPanels />

    </div>
  );
}
