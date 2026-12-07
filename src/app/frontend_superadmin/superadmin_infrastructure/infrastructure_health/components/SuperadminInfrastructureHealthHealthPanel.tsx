// Source-preserved local view; live service contract is not verified.
'use client';
import { Activity, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
export function SuperadminInfrastructureHealthHealthPanel(){
 return (
  <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
      <Activity className="w-6 h-6 text-success" /> System Health Status
    </h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
      {[
        { name: 'Core Application', status: 'Healthy', ping: '12ms', color: 'text-success', bg: 'bg-success-bg', border: 'border-success/20' },
        { name: 'Database (PostgreSQL)', status: 'Healthy', ping: '8ms', color: 'text-success', bg: 'bg-success-bg', border: 'border-success/20' },
        { name: 'Storage (AWS S3)', status: 'Warning', ping: '145ms', color: 'text-warning', bg: 'bg-warning-bg', border: 'border-warning/30' },
        { name: 'External API Gateway', status: 'Healthy', ping: '32ms', color: 'text-success', bg: 'bg-success-bg', border: 'border-success/20' },
        { name: 'Payment Gateway (Razorpay)', status: 'Healthy', ping: '45ms', color: 'text-success', bg: 'bg-success-bg', border: 'border-success/20' },
        { name: 'Email Service (SendGrid)', status: 'Down', ping: 'Timeout', color: 'text-danger', bg: 'bg-danger-bg', border: 'border-danger/30' },
        { name: 'SMS Gateway', status: 'Healthy', ping: '20ms', color: 'text-success', bg: 'bg-success-bg', border: 'border-success/20' },
        { name: 'WhatsApp Service', status: 'Warning', ping: '180ms', color: 'text-warning', bg: 'bg-warning-bg', border: 'border-warning/30' },
      ].map((sys, i) => (
        <div key={i} className={`p-4 rounded-2xl border ${sys.border} bg-bg-page hover:bg-bg-page/50 motion-safe:transition-colors flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${sys.bg}`}>
              {sys.status === 'Healthy' && <CheckCircle className={`w-5 h-5 ${sys.color}`} />}
              {sys.status === 'Warning' && <AlertTriangle className={`w-5 h-5 ${sys.color}`} />}
              {sys.status === 'Down' && <XCircle className={`w-5 h-5 ${sys.color}`} />}
            </div>
            <div>
              <h3 className="font-bold text-primary text-sm">{sys.name}</h3>
              <p className="text-xs text-secondary font-medium mt-0.5">Latency: {sys.ping}</p>
            </div>
          </div>
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${sys.bg} ${sys.color}`}>
            {sys.status}
          </span>
        </div>
      ))}
    </div>
  </div>
 );
}
