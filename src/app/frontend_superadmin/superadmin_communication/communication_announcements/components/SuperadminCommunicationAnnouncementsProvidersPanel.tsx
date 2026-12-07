// Source-preserved local view; live service contract is not verified.
'use client';
import { MessageSquare, CheckCircle, Mail, Smartphone, Activity, Server } from 'lucide-react';
export function SuperadminCommunicationAnnouncementsProvidersPanel(){
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-warning-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
      <Server className="w-6 h-6 text-warning" /> API Provider Status
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
      {/* Email Provider */}
      <div className="p-6 bg-page border border-success rounded-2xl flex flex-col items-center justify-center text-center hover:shadow-md motion-safe:transition-shadow">
        <div className="w-14 h-14 bg-success-bg text-success rounded-full flex items-center justify-center mb-3">
          <Mail className="w-7 h-7" />
        </div>
        <h3 className="font-bold text-text-primary mb-1">SendGrid (Email)</h3>
        <span className="flex items-center gap-1.5 text-xs font-bold text-success bg-success-bg px-3 py-1 rounded-full"><CheckCircle className="w-3.5 h-3.5" /> Operational</span>
        <div className="mt-4 pt-4 border-t border-border w-full flex justify-between text-xs">
          <span className="text-text-secondary font-medium">Daily Limit:</span>
          <span className="font-bold text-primary">12k / 50k</span>
        </div>
      </div>

      {/* SMS Provider */}
      <div className="p-6 bg-page border border-success rounded-2xl flex flex-col items-center justify-center text-center hover:shadow-md motion-safe:transition-shadow">
        <div className="w-14 h-14 bg-success-bg text-success rounded-full flex items-center justify-center mb-3">
          <Smartphone className="w-7 h-7" />
        </div>
        <h3 className="font-bold text-text-primary mb-1">Twilio (SMS)</h3>
        <span className="flex items-center gap-1.5 text-xs font-bold text-success bg-success-bg px-3 py-1 rounded-full"><CheckCircle className="w-3.5 h-3.5" /> Operational</span>
        <div className="mt-4 pt-4 border-t border-border w-full flex justify-between text-xs">
          <span className="text-text-secondary font-medium">Credits:</span>
          <span className="font-bold text-primary">$450 remaining</span>
        </div>
      </div>

      {/* WhatsApp Provider */}
      <div className="p-6 bg-page border border-warning rounded-2xl flex flex-col items-center justify-center text-center hover:shadow-md motion-safe:transition-shadow">
        <div className="w-14 h-14 bg-warning-bg text-warning rounded-full flex items-center justify-center mb-3">
          <MessageSquare className="w-7 h-7" />
        </div>
        <h3 className="font-bold text-text-primary mb-1">Meta API (WhatsApp)</h3>
        <span className="flex items-center gap-1.5 text-xs font-bold text-warning bg-warning-bg px-3 py-1 rounded-full"><Activity className="w-3.5 h-3.5 motion-safe:animate-pulse" /> Degraded Perf.</span>
        <div className="mt-4 pt-4 border-t border-border w-full flex justify-between text-xs">
          <span className="text-text-secondary font-medium">Latency:</span>
          <span className="font-bold text-warning">450ms</span>
        </div>
      </div>
    </div>
  </div>
 );
}
