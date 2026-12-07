// Source-preserved local view; live service contract is not verified.
'use client';
import { Server, Power } from 'lucide-react';
export function SuperadminInfrastructureHealthMaintenancePanel({maintenanceEnabled,setMaintenanceEnabled}:{maintenanceEnabled:boolean;setMaintenanceEnabled:(value:boolean)=>void}){
 return (
  <div className={`bg-card border ${maintenanceEnabled ? 'border-warning' : 'border-border/50'} rounded-3xl p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden transition-colors`}>
    <div className={`absolute -right-10 -bottom-10 w-48 h-48 ${maintenanceEnabled ? 'bg-warning-bg' : 'bg-border/20'} rounded-full blur-3xl transition-colors`}></div>
    <h2 className={`text-xl font-black mb-6 border-b ${maintenanceEnabled ? 'border-warning/30 text-warning' : 'border-border/50 text-primary'} pb-4 flex items-center gap-2 relative z-10 transition-colors`}>
      <Power className="w-6 h-6" /> Maintenance Mode
    </h2>
    
    <div className="space-y-6 relative z-10">
      <div className="flex items-center justify-between p-6 bg-bg-page border border-border/50 rounded-2xl">
        <div>
          <h3 className="font-bold text-primary text-lg">Enable Maintenance Mode</h3>
          <p className="text-sm text-secondary font-medium mt-1">Restrict access to the platform for users and owners. Superadmin access remains available.</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer shrink-0">
          <input type="checkbox" className="sr-only peer" checked={maintenanceEnabled} onChange={() => setMaintenanceEnabled(!maintenanceEnabled)} />
          <div className="w-16 h-8 bg-bg-card border border-border/50 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-warning rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-7 after:w-7 after:transition-all peer-checked:bg-warning"></div>
        </label>
      </div>

      {maintenanceEnabled && (
        <div className="space-y-5 animate-in slide-in-from-top-2">
          <div className="space-y-2">
            <label className="text-sm font-bold text-secondary uppercase tracking-wider">Maintenance Message to Display</label>
            <textarea rows={3} className="w-full px-4 py-3 bg-warning/5 border border-warning/30 rounded-xl focus:ring-2 focus:ring-warning font-medium text-warning-fg placeholder-warning/50" defaultValue="We are currently undergoing scheduled maintenance to upgrade our systems. We will be back online shortly."></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider">Start Time</label>
              <input type="datetime-local" className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-warning font-medium text-primary" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider">Estimated End Time</label>
              <input type="datetime-local" className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-warning font-medium text-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-secondary uppercase tracking-wider">Allowed Roles (Bypass Maintenance)</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer opacity-50">
                <input type="checkbox" checked disabled className="w-5 h-5 rounded border-border text-warning bg-bg-card" />
                <span className="font-bold text-primary">Superadmin (Always)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded border-border text-warning focus:ring-warning bg-bg-card" />
                <span className="font-bold text-primary">Staff / Developer</span>
              </label>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end pt-4 border-t border-border/50 mt-8">
        <button disabled title="Unavailable: verified service required" className={`${maintenanceEnabled ? 'bg-warning hover:bg-warning/90 text-warning-fg' : 'bg-theme-primary hover:bg-theme-primary-hover text-white'} px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg`}>
          <Server className="w-5 h-5" /> Save Configuration
        </button>
      </div>
    </div>
  </div>
 );
}
