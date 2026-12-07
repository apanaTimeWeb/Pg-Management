// Source-preserved local view; live service contract is not verified.
'use client';
import { useId } from 'react';
import { Server, Power } from 'lucide-react';
export function SuperadminInfrastructureHealthMaintenancePanel({maintenanceEnabled,setMaintenanceEnabled}:{maintenanceEnabled:boolean;setMaintenanceEnabled:(value:boolean)=>void}){
 const id=useId();
 return (
  <div className={`bg-card border ${maintenanceEnabled ? 'border-warning' : 'border-border'} rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden motion-safe:transition-colors`}>
    <div className={`absolute -right-10 -bottom-10 w-48 h-48 ${maintenanceEnabled ? 'bg-warning-bg' : 'bg-border'} rounded-full blur-3xl motion-safe:transition-colors`}></div>
    <h2 className={`text-xl font-black mb-6 border-b ${maintenanceEnabled ? 'border-warning text-warning' : 'border-border text-text-primary'} pb-4 flex items-center gap-2 relative z-10 motion-safe:transition-colors`}>
      <Power className="w-6 h-6" /> Maintenance Mode
    </h2>
    
    <div className="space-y-6 relative z-10">
      <div className="flex items-center justify-between p-6 bg-page border border-border rounded-2xl">
        <div>
          <h3 className="font-bold text-text-primary text-lg">Enable Maintenance Mode</h3>
          <p className="text-sm text-text-secondary font-medium mt-1">Preview only: changing this switch does not restrict access or schedule platform maintenance.</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer shrink-0">
          <input type="checkbox" role="switch" aria-label="Maintenance mode (preview)" className="sr-only peer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" checked={maintenanceEnabled} onChange={event => setMaintenanceEnabled(event.target.checked)} />
          <div className="w-16 h-8 bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-warning rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-7 after:w-7 motion-safe:after:transition-transform peer-checked:bg-warning"></div>
        </label>
      </div>

      {maintenanceEnabled && (
        <div className="space-y-5 motion-safe:animate-in motion-safe:slide-in-from-top-2">
          <div className="space-y-2">
            <label htmlFor={id+'-message'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">Maintenance Message to Display</label>
            <textarea id={id+'-message'} rows={3} className="w-full px-4 py-3 bg-warning-bg border border-warning rounded-xl focus:ring-2 focus:ring-warning font-medium text-text-primary placeholder:text-text-secondary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" defaultValue="We are currently undergoing scheduled maintenance to upgrade our systems. We will be back online shortly."></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor={id+'-start'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">Start Time</label>
              <input id={id+'-start'} type="datetime-local" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-warning font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
            </div>
            <div className="space-y-2">
              <label htmlFor={id+'-end'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">Estimated End Time</label>
              <input id={id+'-end'} type="datetime-local" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-warning font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-bold text-text-secondary uppercase tracking-wider">Example allowed roles (no policy applied)</p>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer opacity-50">
                <input type="checkbox" checked disabled className="w-5 h-5 rounded border-border text-warning bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                <span className="font-bold text-text-primary">Superadmin (sample default)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded border-border text-warning focus:ring-warning bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                <span className="font-bold text-text-primary">Staff / Developer</span>
              </label>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end pt-4 border-t border-border mt-8">
        <button type="button" disabled title="Unavailable: verified service required" className={`${maintenanceEnabled ? 'bg-warning-bg text-text-primary border border-warning' : 'bg-primary-subtle text-text-primary border border-border hover:bg-overlay'} px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg`}>
          <Server className="w-5 h-5" /> Save Configuration
        </button>
      </div>
    </div>
  </div>
 );
}
