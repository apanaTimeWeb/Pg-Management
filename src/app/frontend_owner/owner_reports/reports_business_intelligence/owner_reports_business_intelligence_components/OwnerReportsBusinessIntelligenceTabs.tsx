'use client';

import { Activity, DollarSign, Users, BarChart3, Zap } from 'lucide-react';
import type { ReportTab } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

const TABS = [
    { key: 'overview',   label: 'Overview',    icon: Activity },
    { key: 'financial',  label: 'Financial',   icon: DollarSign },
    { key: 'students',   label: 'Students',    icon: Users },
    { key: 'operations', label: 'Operations',  icon: BarChart3 },
    { key: 'bi',         label: 'Business Intelligence', icon: Zap },
] as const;

/** Five original tabs with overview as initial selection. */
export function OwnerReportsBusinessIntelligenceTabs({ activeTab, setActiveTab }: { activeTab: ReportTab; setActiveTab: (tab: ReportTab) => void }) {
  return (
      <div className="flex gap-1 bg-card border border-border rounded-xl p-1 overflow-x-auto">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button key={key} data-testid={`owner_reports_business_intelligence-tabs-${key}`} onClick={() => setActiveTab(key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${activeTab === key ? 'bg-[#2D7D9A] text-white shadow-sm' : 'text-secondary hover:text-primary'}`}>
            <Icon className="w-3.5 h-3.5" /> {label}
          </button>
        ))}
      </div>
  );
}
