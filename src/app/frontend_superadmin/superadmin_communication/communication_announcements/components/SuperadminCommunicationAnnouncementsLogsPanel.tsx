// Source-preserved local view; live service contract is not verified.
'use client';
import { MessageSquare, Send, Mail, Smartphone } from 'lucide-react';
export function SuperadminCommunicationAnnouncementsLogsPanel(){
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
      <Send className="w-6 h-6 text-success" /> Message Delivery Logs
    </h2>
    
    <p role="status" className="mb-4 text-sm text-text-secondary">Sample delivery records only. Recipient details are redacted.</p>
    <div className="overflow-x-auto">
      <table aria-label="Sample message delivery logs" className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Recipient</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Channel</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Type / Template</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
            <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            { to: '••••@example.test', ch: 'Email', tpl: 'Invoice Generated', status: 'Delivered', time: '2 mins ago', icon: Mail, color: 'text-info' },
            { to: '•••• 0100', ch: 'WhatsApp', tpl: 'PG Approval', status: 'Read', time: '15 mins ago', icon: MessageSquare, color: 'text-success' },
            { to: '•••• 0101', ch: 'SMS', tpl: 'OTP Verification', status: 'Failed', time: '1 hour ago', icon: Smartphone, color: 'text-danger', error: true },
            { to: '••••@example.test', ch: 'Email', tpl: 'Subscription Expiry', status: 'Sent', time: '3 hours ago', icon: Mail, color: 'text-info' },
          ].map((log, i) => (
            <tr key={i} className="hover:bg-page motion-safe:transition-colors">
              <td className="py-4 px-4 text-sm font-bold text-text-primary">{log.to}</td>
              <td className="py-4 px-4">
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-bold bg-page border border-border ${log.color}`}>
                  <log.icon className="w-3 h-3" /> {log.ch}
                </span>
              </td>
              <td className="py-4 px-4 text-sm text-text-secondary font-medium">{log.tpl}</td>
              <td className="py-4 px-4">
                <span className={`px-2 py-1 rounded text-[10px] font-bold ${log.error ? 'bg-danger-bg text-danger' : 'bg-success-bg text-success'}`}>
                  {log.status}
                </span>
              </td>
              <td className="py-4 px-4 text-sm text-text-secondary">{log.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
 );
}
