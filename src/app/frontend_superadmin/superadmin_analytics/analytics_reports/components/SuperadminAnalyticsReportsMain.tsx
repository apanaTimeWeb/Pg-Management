'use client';

import { useState, useEffect } from 'react';
import type { SuperadminAnalyticsReportsHostInput } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/contracts/host-stubs';
import { BarChart3, Building2, Users, Package, DollarSign, Activity, Calendar, Download, Filter, Search } from 'lucide-react';

import { SuperadminAnalyticsReportsPgPreview } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsPgPreview';
import { SuperadminAnalyticsReportsUserPreview } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsUserPreview';
import { SuperadminAnalyticsReportsSubscriptionPreview } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsSubscriptionPreview';
import { SuperadminAnalyticsReportsFinancialPreview } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsFinancialPreview';
import { SuperadminAnalyticsReportsOperationalPreview } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsOperationalPreview';

export function SuperadminAnalyticsReportsMain({ tab: tabQuery, onViewChange }: SuperadminAnalyticsReportsHostInput = {}) {
  const tabs = [
    { id: 'pg', label: 'PG Reports', icon: Building2, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'users', label: 'User Reports', icon: Users, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'subscriptions', label: 'Subscriptions', icon: Package, color: 'text-purple', bg: 'bg-purple-bg' },
    { id: 'financial', label: 'Financials', icon: DollarSign, color: 'text-warning', bg: 'bg-warning-bg' },
    { id: 'operational', label: 'Operations', icon: Activity, color: 'text-danger', bg: 'bg-danger-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'pg';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);



  return (
    <div className="w-full h-full space-y-6 pb-20">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration workspace. Sample values are not live records. Disabled actions require a verified service or completed workflow.</p>
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <BarChart3 className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <BarChart3 className="w-8 h-8" /> Reports & Analytics
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Platform-level insights covering PGs, Users, Finances, and Operations.
            </p>
          </div>
          
          {/* Global Filters & Export */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-page p-1.5 rounded-xl backdrop-blur-md border border-border">
              <select aria-label="Preview report period" aria-describedby="superadmin-analytics-filter-note" className="bg-transparent text-text-primary font-bold text-sm outline-none cursor-pointer px-2 py-1 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                <option className="text-text-primary">Last 30 Days</option>
                <option className="text-text-primary">This Year</option>
                <option disabled className="text-text-primary">Custom Date (unavailable)</option>
              </select>
            </div>
            <div className="flex items-center gap-2 bg-page p-1.5 rounded-xl backdrop-blur-md border border-border">
              <select aria-label="Preview property status" aria-describedby="superadmin-analytics-filter-note" className="bg-transparent text-text-primary font-bold text-sm outline-none cursor-pointer px-2 py-1 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                <option className="text-text-primary">All PGs</option>
                <option className="text-text-primary">Active PGs</option>
                <option className="text-text-primary">Suspended PGs</option>
              </select>
            </div>
            <div className="flex items-center gap-2 bg-page p-1.5 rounded-xl backdrop-blur-md border border-border">
              <select aria-label="Preview subscription plan" aria-describedby="superadmin-analytics-filter-note" className="bg-transparent text-text-primary font-bold text-sm outline-none cursor-pointer px-2 py-1 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                <option className="text-text-primary">All Plans</option>
                <option className="text-text-primary">Pro Plan</option>
                <option className="text-text-primary">Basic Plan</option>
              </select>
            </div>
            
            <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-page backdrop-blur text-text-primary border border-border px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <Download className="w-4 h-4" /> Export Report
            </button>
          </div>
        </div>
      </div>

      <p id="superadmin-analytics-filter-note" className="text-sm text-text-secondary">These selectors are preview choices only; sample analytics do not change without a verified reporting service.</p>

      <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button" aria-pressed={activeTab === tab.id}
              onClick={() => onViewChange ? onViewChange(tab.id) : setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold motion-safe:transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-primary-subtle text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:bg-page hover:text-text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? tab.bg : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-text-primary' : tab.color}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="w-full space-y-6">
          
          {/* PG REPORTS TAB */}
          {activeTab === 'pg' && <SuperadminAnalyticsReportsPgPreview />}

          {/* USER REPORTS TAB */}
          {activeTab === 'users' && <SuperadminAnalyticsReportsUserPreview />}

          {/* SUBSCRIPTION REPORTS TAB */}
          {activeTab === 'subscriptions' && <SuperadminAnalyticsReportsSubscriptionPreview />}

          {/* FINANCIAL REPORTS TAB */}
          {activeTab === 'financial' && <SuperadminAnalyticsReportsFinancialPreview />}

          {/* OPERATIONAL REPORTS TAB */}
          {activeTab === 'operational' && <SuperadminAnalyticsReportsOperationalPreview />}

        </div>
      </div>
    </div>
  );
}
