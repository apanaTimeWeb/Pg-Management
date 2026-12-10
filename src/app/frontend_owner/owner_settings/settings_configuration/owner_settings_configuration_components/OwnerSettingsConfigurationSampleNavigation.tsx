'use client';

import { Menu } from 'lucide-react';
import { OWNER_SETTINGS_SAMPLE_TABS } from '../owner_settings_configuration_constants/OwnerSettingsConfigurationSampleConstants';
import type { OwnerSettingsSampleTab } from '../owner_settings_configuration_types/OwnerSettingsConfigurationSampleTypes';

/** Preserve mobile menu open/close and desktop selection without resetting mobile state. */
export function OwnerSettingsConfigurationSampleNavigation({ activeTab, setActiveTab, isMobileMenuOpen, setIsMobileMenuOpen }: { activeTab: OwnerSettingsSampleTab; setActiveTab: (tab: OwnerSettingsSampleTab) => void; isMobileMenuOpen: boolean; setIsMobileMenuOpen: (open: boolean) => void }) {
  return (
    <>
        <div className="lg:hidden relative">
          <button data-testid="owner_settings_configuration-sample-mobile-menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-full flex items-center justify-between bg-card border border-border p-4 rounded-2xl shadow-sm"
          >
            <div className="flex items-center gap-3">
              {(() => {
                const active = OWNER_SETTINGS_SAMPLE_TABS.find(t => t.id === activeTab);
                if (!active) return null;
                const Icon = active.icon;
                return (
                  <>
                    <div className={`p-2 rounded-lg ${active.bg} ${active.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-primary">{active.label}</span>
                  </>
                );
              })()}
            </div>
            <Menu className="w-5 h-5 text-[var(--text-disabled)]" />
          </button>

          {isMobileMenuOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border/50 rounded-2xl shadow-xl z-10 p-2 space-y-1">
              {OWNER_SETTINGS_SAMPLE_TABS.map(tab => (
                <button
                  key={tab.id}
                  data-testid={`owner_settings_configuration-sample-mobile-${tab.id}`}
                  onClick={() => { setActiveTab(tab.id); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-semibold text-sm ${
                    activeTab === tab.id ? 'bg-page text-primary' : 'text-secondary hover:bg-page'
                  }`}
                >
                  <tab.icon className={`w-5 h-5 ${tab.color}`} />
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Sidebar Tabs */}
        <div className="hidden lg:flex lg:w-64 flex-col gap-1 shrink-0 bg-card p-3 rounded-2xl shadow-sm border border-border/50">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 mb-2 mt-2">Settings Menu</h3>
          {OWNER_SETTINGS_SAMPLE_TABS.map(tab => (
            <button
              key={tab.id}
              data-testid={`owner_settings_configuration-sample-desktop-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-bold text-sm ${
                activeTab === tab.id
                  ? 'bg-page text-primary shadow-sm border border-border/50'
                  : 'text-[var(--text-disabled)] hover:bg-page hover:text-secondary border border-transparent'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? tab.bg : ''}`}>
                <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? tab.color : 'text-gray-400'}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>
    </>
  );
}
