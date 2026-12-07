'use client';
import { Activity, Bell, AlertCircle, Clock } from 'lucide-react';

export function SuperadminPlansSubscriptionsRenewalPreview() {
  return (
            <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-purple-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-primary mb-8 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
                <Activity className="w-6 h-6 text-purple" /> Automated Renewal & Dunning Workflow
              </h2>
              
              <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-info-bg text-info flex items-center justify-center font-bold border border-info/30 shadow-sm shrink-0"><Bell className="w-5 h-5" /></div>
                  <div className="bg-bg-page border border-border/50 p-4 rounded-2xl flex-1 hover:border-info/50 motion-safe:transition-colors">
                     <h3 className="font-bold text-primary text-sm flex justify-between"><span>30 Days Before Expiry</span> <span className="text-info text-xs bg-info-bg px-2 py-0.5 rounded">Email</span></h3>
                     <p className="text-xs text-secondary font-medium mt-1">Send early renewal reminder with early-bird discount offer.</p>
                  </div>
                </div>
                
                <div className="w-0.5 h-6 bg-border/50 mx-auto"></div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-warning-bg text-warning flex items-center justify-center font-bold border border-warning/30 shadow-sm shrink-0"><Bell className="w-5 h-5" /></div>
                  <div className="bg-bg-page border border-border/50 p-4 rounded-2xl flex-1 hover:border-warning/50 motion-safe:transition-colors">
                     <h3 className="font-bold text-primary text-sm flex justify-between"><span>15 Days Before Expiry</span> <span className="text-warning text-xs bg-warning-bg px-2 py-0.5 rounded">Email + SMS</span></h3>
                     <p className="text-xs text-secondary font-medium mt-1">Send standard payment reminder with invoice attachment.</p>
                  </div>
                </div>

                <div className="w-0.5 h-6 bg-border/50 mx-auto"></div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-danger-bg text-danger flex items-center justify-center font-bold border border-danger/30 shadow-sm shrink-0"><AlertCircle className="w-5 h-5" /></div>
                  <div className="bg-bg-page border border-border/50 p-4 rounded-2xl flex-1 hover:border-danger/50 motion-safe:transition-colors">
                     <h3 className="font-bold text-primary text-sm flex justify-between"><span>7 Days Before Expiry</span> <span className="text-danger text-xs bg-danger-bg px-2 py-0.5 rounded">WhatsApp + Call Task</span></h3>
                     <p className="text-xs text-secondary font-medium mt-1">Send urgent reminder. Create manual follow-up task for Account Manager.</p>
                  </div>
                </div>

                <div className="w-0.5 h-6 bg-border/50 mx-auto"></div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary-subtle text-theme-primary flex items-center justify-center font-bold border border-theme-primary/30 shadow-sm shrink-0"><Clock className="w-5 h-5" /></div>
                  <div className="bg-bg-page border border-border/50 p-4 rounded-2xl flex-1 hover:border-theme-primary/50 motion-safe:transition-colors">
                     <h3 className="font-bold text-primary text-sm flex justify-between"><span>Expiry Date</span> <span className="text-theme-primary text-xs bg-primary-subtle px-2 py-0.5 rounded">System Action</span></h3>
                     <p className="text-xs text-secondary font-medium mt-1">Move PG to <strong className="text-theme-primary">Grace Period (7 Days)</strong>. Show warning banner in PG Admin dashboard.</p>
                  </div>
                </div>

                <div className="w-0.5 h-6 bg-border/50 mx-auto"></div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-card border-2 border-danger text-danger flex items-center justify-center font-bold shadow-sm shrink-0"><X className="w-6 h-6" /></div>
                  <div className="bg-danger/5 border border-danger/30 p-4 rounded-2xl flex-1">
                     <h3 className="font-bold text-danger text-sm">Grace End - Account Suspension</h3>
                     <p className="text-xs text-danger/80 font-bold mt-1">Automatically suspend PG Owner access. Restrict student logins for this PG.</p>
                  </div>
                </div>

              </div>
            </div>
  );
}
