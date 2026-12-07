// RESPONSIBILITY: Flags Panel presentation within the owning preview capability.
'use client';
import { ToggleLeft, Zap, MessageSquare, CreditCard, Bot } from 'lucide-react';

export function SuperadminFeatureFlagsControlsFlagsPanel({ flags, onToggle }: { flags: Readonly<Record<'advReports' | 'whatsapp' | 'onlinePayment' | 'aiFeatures', boolean>>; onToggle: (key: 'advReports' | 'whatsapp' | 'onlinePayment' | 'aiFeatures') => void }) {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <ToggleLeft className="w-6 h-6 text-info" /> Global Feature Flags
              </h2>
              
              <div className="space-y-4 relative z-10">
                <p className="text-text-secondary font-medium mb-6">Change local preview switches only. No feature entitlement or platform configuration is changed.</p>
                
                {/* Advanced Reports */}
                <div className="flex items-center justify-between p-5 bg-page border border-border rounded-2xl hover:border-info motion-safe:transition-colors group">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-info-bg text-info rounded-xl shrink-0"><Zap className="w-6 h-6" /></div>
                    <div>
                      <h3 className="font-bold text-text-primary group-hover:text-info motion-safe:transition-colors">Advanced Reports</h3>
                      <p className="text-xs text-text-secondary font-medium mt-1">Unlock detailed analytics and multi-PG financial reports.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" aria-label="Advanced reports (preview)" className="sr-only peer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" role="switch" checked={flags.advReports} onChange={() => onToggle('advReports')} />
                    <div className="w-14 h-7 bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-border-focus rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-6 after:w-6 motion-safe:after:transition-transform peer-checked:bg-success"></div>
                  </label>
                </div>

                {/* WhatsApp Integration */}
                <div className="flex items-center justify-between p-5 bg-page border border-border rounded-2xl hover:border-success motion-safe:transition-colors group">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-success-bg text-success rounded-xl shrink-0"><MessageSquare className="w-6 h-6" /></div>
                    <div>
                      <h3 className="font-bold text-text-primary group-hover:text-success motion-safe:transition-colors">WhatsApp Notifications</h3>
                      <p className="text-xs text-text-secondary font-medium mt-1">Send invoice alerts and rent reminders directly to students via WhatsApp.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" aria-label="WhatsApp (preview)" className="sr-only peer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" role="switch" checked={flags.whatsapp} onChange={() => onToggle('whatsapp')} />
                    <div className="w-14 h-7 bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-border-focus rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-6 after:w-6 motion-safe:after:transition-transform peer-checked:bg-success"></div>
                  </label>
                </div>

                {/* Online Payment */}
                <div className="flex items-center justify-between p-5 bg-page border border-border rounded-2xl hover:border-warning motion-safe:transition-colors group">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-warning-bg text-warning rounded-xl shrink-0"><CreditCard className="w-6 h-6" /></div>
                    <div>
                      <h3 className="font-bold text-text-primary group-hover:text-warning motion-safe:transition-colors">Online Payments Gateway</h3>
                      <p className="text-xs text-text-secondary font-medium mt-1">Allow students to pay rent via UPI and Credit Cards in the app.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" aria-label="Online payment (preview)" className="sr-only peer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" role="switch" checked={flags.onlinePayment} onChange={() => onToggle('onlinePayment')} />
                    <div className="w-14 h-7 bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-border-focus rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-6 after:w-6 motion-safe:after:transition-transform peer-checked:bg-success"></div>
                  </label>
                </div>

                {/* AI Features */}
                <div className="flex items-center justify-between p-5 bg-page border border-border rounded-2xl hover:border-purple motion-safe:transition-colors group">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-purple-bg text-purple rounded-xl shrink-0"><Bot className="w-6 h-6" /></div>
                    <div>
                      <h3 className="font-bold text-text-primary group-hover:text-purple motion-safe:transition-colors">AI Smart Insights</h3>
                      <p className="text-xs text-text-secondary font-medium mt-1">Illustrates AI-driven predictive insights for PG growth and bed occupancy.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" aria-label="AI features (preview)" className="sr-only peer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" role="switch" checked={flags.aiFeatures} onChange={() => onToggle('aiFeatures')} />
                    <div className="w-14 h-7 bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-border-focus rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-6 after:w-6 motion-safe:after:transition-transform peer-checked:bg-success"></div>
                  </label>
                </div>

              </div>
            </div>
  );
}
