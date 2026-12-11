'use client';
import React from 'react';
import { Building2 } from 'lucide-react';

interface Props { gateTiming: string; setGateTiming: (value: string) => void; visitorAllowed: boolean; setVisitorAllowed: (value: boolean) => void; }
export default function ManagerSettingsConfigurationPropertyRules({ gateTiming, setGateTiming, visitorAllowed, setVisitorAllowed }: Props) {
  return (
      <div className="bg-card border border-border rounded-lg p-5">
        <h2 className="text-lg font-black text-primary mb-4 flex items-center gap-2 border-b border-border pb-2">
          <Building2 className="w-5 h-5 text-warning" /> Property Rules
        </h2>
        <div className="space-y-4 max-w-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-primary">Gate Closing Time</p>
              <p className="text-xs text-secondary">Time after which late entry is marked</p>
            </div>
            <input aria-label="Gate Closing Time" 
              type="time" 
              value={gateTiming}
              onChange={(e) => setGateTiming(e.target.value)}
              className="bg-input border border-border rounded-md px-3 py-1.5 text-sm text-primary outline-none focus:border-warning" 
            />
          </div>
          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-sm font-bold text-primary">Allow Visitors</p>
              <p className="text-xs text-secondary">Can students bring visitors?</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input aria-label="Allow Visitors" type="checkbox" className="sr-only peer" checked={visitorAllowed} onChange={(e) => setVisitorAllowed(e.target.checked)} />
              <div className="w-11 h-6 bg-input border-border border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success"></div>
            </label>
          </div>
        </div>
      </div>
  );
}
