// Source-preserved local view; live service contract is not verified.
'use client';
import { Bug, Eye, CheckCircle, Search, Filter } from 'lucide-react';
export function SuperadminInfrastructureHealthLogsPanel(){
 return (
  <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/50 pb-6 mb-6">
      <h2 className="text-xl font-black text-primary flex items-center gap-2">
        <Bug className="w-6 h-6 text-danger" /> Error Logs
      </h2>
      <div className="flex gap-2">
        <div className="relative">
          <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search logs..." className="pl-9 pr-4 py-2 bg-bg-page border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-theme-primary" />
        </div>
        <button disabled title="Unavailable: verified service required" className="p-2 border border-border/50 bg-bg-page rounded-xl text-secondary hover:text-primary motion-safe:transition-colors">
          <Filter className="w-4 h-4" />
        </button>
      </div>
    </div>
    
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="border-b border-border/50">
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Timestamp</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Type</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Error Message</th>
            <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/30">
          {[
            { time: '2 mins ago', type: 'Payment Error', msg: 'Webhook verification failed for sub_123', alert: 'text-danger', bg: 'bg-danger-bg' },
            { time: '1 hour ago', type: 'Notification Error', msg: 'Failed to send WhatsApp template to +91...', alert: 'text-warning', bg: 'bg-warning-bg' },
            { time: '3 hours ago', type: 'Auth Error', msg: 'Invalid token signature detected (IP: 45.x.x.x)', alert: 'text-danger', bg: 'bg-danger-bg' },
            { time: '5 hours ago', type: 'Application Error', msg: 'NullReferenceException in DashboardController', alert: 'text-danger', bg: 'bg-danger-bg' },
            { time: '1 day ago', type: 'API Error', msg: 'Rate limit exceeded on external API provider', alert: 'text-warning', bg: 'bg-warning-bg' },
          ].map((log, i) => (
            <tr key={i} className="hover:bg-bg-page/50 motion-safe:transition-colors group">
              <td className="py-4 px-4 text-sm font-medium text-secondary">{log.time}</td>
              <td className="py-4 px-4">
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${log.bg} ${log.alert}`}>
                  {log.type}
                </span>
              </td>
              <td className="py-4 px-4 text-sm font-bold text-primary truncate max-w-xs">{log.msg}</td>
              <td className="py-4 px-4 text-right space-x-2">
                <button disabled title="Unavailable: verified service required" className="p-1.5 text-info hover:bg-info-bg rounded-lg motion-safe:transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button disabled title="Unavailable: verified service required" className="p-1.5 text-success hover:bg-success-bg rounded-lg motion-safe:transition-colors">
                  <CheckCircle className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
 );
}
