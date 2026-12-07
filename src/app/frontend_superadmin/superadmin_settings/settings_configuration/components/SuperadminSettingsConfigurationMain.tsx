'use client';

import { useState, useEffect } from 'react';
import type { SuperadminSettingsConfigurationHostInput } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/contracts/host-stubs';
import { Settings, Globe, Building, Bell, ShieldCheck, HardDrive, Save } from 'lucide-react';

import { SuperadminSettingsConfigurationPlatformPreview } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationPlatformPreview';
import { SuperadminSettingsConfigurationPgDefaultsPreview } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationPgDefaultsPreview';
import { SuperadminSettingsConfigurationNotificationsPreview } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationNotificationsPreview';
import { SuperadminSettingsConfigurationSecurityPreview } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationSecurityPreview';
import { SuperadminSettingsConfigurationStoragePreview } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationStoragePreview';

export function SuperadminSettingsConfigurationMain({ tab: tabQuery, onViewChange }: SuperadminSettingsConfigurationHostInput = {}) {
  const tabs = [
    { id: 'platform', label: 'Platform Settings', icon: Globe, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'pg', label: 'Default PG Settings', icon: Building, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'notifications', label: 'Notification Rules', icon: Bell, color: 'text-warning', bg: 'bg-warning-bg' },
    { id: 'security', label: 'Security Policy', icon: ShieldCheck, color: 'text-danger', bg: 'bg-danger-bg' },
    { id: 'storage', label: 'File & Storage', icon: HardDrive, color: 'text-purple', bg: 'bg-purple-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'platform';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab, tabQuery]);



  return (
    <div className="w-full h-full space-y-6 pb-20">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration workspace. Sample values are not live records. Disabled actions require a verified service or completed workflow.</p>
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Settings className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <Settings className="w-8 h-8" /> Global Configuration
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Manage platform-wide configurations, default PG parameters, security policies, and storage limits.
            </p>
          </div>
          <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <Save className="w-5 h-5" /> Save All Changes
          </button>
        </div>
      </div>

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
          
          {/* PLATFORM SETTINGS TAB */}
          {activeTab === 'platform' && <SuperadminSettingsConfigurationPlatformPreview />}

          {/* DEFAULT PG SETTINGS TAB */}
          {activeTab === 'pg' && <SuperadminSettingsConfigurationPgDefaultsPreview />}

          {/* NOTIFICATION RULES TAB */}
          {activeTab === 'notifications' && <SuperadminSettingsConfigurationNotificationsPreview />}

          {/* SECURITY POLICY TAB */}
          {activeTab === 'security' && <SuperadminSettingsConfigurationSecurityPreview />}

          {/* FILE / STORAGE TAB */}
          {activeTab === 'storage' && <SuperadminSettingsConfigurationStoragePreview />}

        </div>
      </div>
    </div>
  );
}
