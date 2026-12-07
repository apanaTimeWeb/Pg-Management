'use client';
import { Bell } from 'lucide-react';

export function SuperadminSettingsConfigurationNotificationsPreview() {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-warning-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <Bell className="w-6 h-6 text-warning" /> Notification Event Rules
              </h2>
              
              <p role="status" className="relative z-10 mb-4 text-sm text-text-secondary">Changes are local preview only; no notification rule is saved or sent.</p>
              <div className="relative z-10 overflow-x-auto">
                <table aria-label="Notification event rules preview" className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Event Name</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Email</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">SMS</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">WhatsApp</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">In-App</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { name: 'New PG Registration', email: true, sms: false, wa: false, inapp: true },
                      { name: 'PG Approval', email: true, sms: true, wa: true, inapp: true },
                      { name: 'Subscription Expiry', email: true, sms: true, wa: true, inapp: true },
                      { name: 'Payment Success', email: true, sms: true, wa: true, inapp: true },
                      { name: 'Payment Failure', email: true, sms: true, wa: true, inapp: true },
                      { name: 'User Creation', email: true, sms: true, wa: true, inapp: false },
                      { name: 'Password Reset', email: true, sms: true, wa: false, inapp: false },
                      { name: 'Support Ticket', email: true, sms: false, wa: false, inapp: true },
                      { name: 'System Announcement', email: true, sms: false, wa: false, inapp: true },
                    ].map(event => (
                      <tr key={event.name} className="hover:bg-page motion-safe:transition-colors">
                        <td className="py-4 px-4 text-sm font-bold text-text-primary">{event.name}</td>
                        <td className="py-4 px-4 text-center">
                          <input type="checkbox" aria-label={`${event.name}: Email`} defaultChecked={event.email} className="w-5 h-5 rounded border-border text-warning focus:ring-warning bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                        </td>
                        <td className="py-4 px-4 text-center">
                          <input type="checkbox" aria-label={`${event.name}: SMS`} defaultChecked={event.sms} className="w-5 h-5 rounded border-border text-warning focus:ring-warning bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                        </td>
                        <td className="py-4 px-4 text-center">
                          <input type="checkbox" aria-label={`${event.name}: WhatsApp`} defaultChecked={event.wa} className="w-5 h-5 rounded border-border text-warning focus:ring-warning bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                        </td>
                        <td className="py-4 px-4 text-center">
                          <input type="checkbox" aria-label={`${event.name}: In-App`} defaultChecked={event.inapp} className="w-5 h-5 rounded border-border text-warning focus:ring-warning bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
  );
}
