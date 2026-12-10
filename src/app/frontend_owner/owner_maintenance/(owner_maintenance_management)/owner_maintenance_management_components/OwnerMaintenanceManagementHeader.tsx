'use client';

import { Wrench, RefreshCw } from 'lucide-react';

interface OwnerMaintenanceManagementHeaderProps {
  load: () => void;
}

export function OwnerMaintenanceManagementHeader({ load }: OwnerMaintenanceManagementHeaderProps) {
  return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-primary flex items-center gap-2">
            <Wrench className="w-6 h-6 text-[#2D7D9A]" /> Maintenance Management
          </h1>
          <p className="text-sm text-secondary mt-1">AMC contracts, preventive schedule, and complaint log.</p>
        </div>
        <button onClick={load} className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-md text-sm font-medium text-primary hover:border-primary transition-colors">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>
  );
}
