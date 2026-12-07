'use client';
import { SuperadminFeatureFlagsControlsPreviewHeader } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsControlsPreviewHeader';
import { SuperadminFeatureFlagsControlsFlagsPanel } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsControlsFlagsPanel';
import { SuperadminFeatureFlagsControlsSystemVersionPanel } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsControlsSystemVersionPanel';

import React, { useState, useEffect } from 'react';
import type { SuperadminFeatureFlagsControlsHostInput } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/contracts/host-stubs';
import { ToggleLeft, Server } from 'lucide-react';

export function SuperadminFeatureFlagsControlsMain({ tab: tabQuery, onViewChange }: SuperadminFeatureFlagsControlsHostInput = {}) {
  const tabs = [
    { id: 'flags', label: 'Feature Flags', icon: ToggleLeft, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'system', label: 'System Version', icon: Server, color: 'text-success', bg: 'bg-success-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'flags';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);



  // Feature Flags State
  const [flags, setFlags] = useState({
    advReports: true,
    whatsapp: false,
    onlinePayment: true,
    aiFeatures: false
  });

  const toggleFlag = (key: keyof typeof flags) => {
    setFlags(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full h-full space-y-6">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration workspace. Sample values are not live records. Disabled actions require a verified service or completed workflow.</p>
      
      {/* Header Banner */}
      <SuperadminFeatureFlagsControlsPreviewHeader enabledCount={Object.values(flags).filter(Boolean).length} />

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
                  : 'text-text-secondary hover:bg-bg-page hover:text-text-primary'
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
          
          {/* FEATURE FLAGS TAB */}
          {activeTab === 'flags' && <SuperadminFeatureFlagsControlsFlagsPanel flags={flags} onToggle={toggleFlag} />}

          {/* SYSTEM VERSION TAB */}
          {activeTab === 'system' && <SuperadminFeatureFlagsControlsSystemVersionPanel />}

          </div>
      </div>
    </div>
  );
}
