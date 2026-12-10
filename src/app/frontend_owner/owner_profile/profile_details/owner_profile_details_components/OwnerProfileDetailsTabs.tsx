'use client';

import { LogOut } from 'lucide-react';
import type { OwnerProfileDetailsTabsProps } from '../owner_profile_details_types/OwnerProfileDetailsTypes';
import { PROFILE_TABS } from '../owner_profile_details_constants/OwnerProfileDetailsConstants';

/** Original six tab controls and unwired profile logout button. */
export function OwnerProfileDetailsTabs({ activeTab, setActiveTab }: OwnerProfileDetailsTabsProps) {
  return (
        <div className="lg:col-span-1 space-y-2">
          {PROFILE_TABS.map((tab) => (
            <button
              key={tab.id}
              data-testid={`owner_profile_details-tabs-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-semibold text-sm ${
                activeTab === tab.id
                  ? 'bg-card shadow-md text-primary border-l-4 border-[#F5A623]'
                  : 'text-[var(--text-disabled)] hover:bg-[var(--bg-overlay)] hover:text-secondary border-l-4 border-transparent'
              }`}
            >
              <div className={`p-2 rounded-lg ${activeTab === tab.id ? tab.bg : 'bg-[var(--bg-overlay)]'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? tab.color : 'text-gray-400'}`} />
              </div>
              {tab.label}
            </button>
          ))}

          <div className="pt-6 mt-6 border-t border-border">
            <button data-testid="owner_profile_details-tabs-logout" className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 font-bold transition-colors">
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
  );
}
