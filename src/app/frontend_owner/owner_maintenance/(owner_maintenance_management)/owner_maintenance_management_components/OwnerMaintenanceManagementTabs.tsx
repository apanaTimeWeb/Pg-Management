'use client';

import { Wrench, Shield, Calendar } from 'lucide-react';

export type OwnerMaintenanceManagementTab = 'amc' | 'preventive' | 'log';

interface OwnerMaintenanceManagementTabsProps {
  activeTab: OwnerMaintenanceManagementTab;
  setActiveTab: (tab: OwnerMaintenanceManagementTab) => void;
}

export function OwnerMaintenanceManagementTabs({ activeTab, setActiveTab }: OwnerMaintenanceManagementTabsProps) {
  return (
      <div className="flex gap-1 bg-card border border-border rounded-xl p-1 w-fit">
        {([
          { key: 'amc',        label: 'AMC Contracts',        icon: Shield },
          { key: 'preventive', label: 'Preventive Schedule',  icon: Calendar },
          { key: 'log',        label: 'Complaint Log',        icon: Wrench },
        ] as const).map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setActiveTab(key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${activeTab === key ? 'bg-[#2D7D9A] text-white' : 'text-secondary hover:text-primary'}`}>
            <Icon className="w-3.5 h-3.5" /> {label}
          </button>
        ))}
      </div>
  );
}
