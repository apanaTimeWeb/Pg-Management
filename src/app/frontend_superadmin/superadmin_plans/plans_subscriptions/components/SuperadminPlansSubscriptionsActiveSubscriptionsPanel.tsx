// RESPONSIBILITY: Active Subscriptions Panel presentation within the owning preview capability.
'use client';
import { Users } from 'lucide-react';

export function SuperadminPlansSubscriptionsActiveSubscriptionsPanel() {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
                <Users className="w-6 h-6 text-success" /> Active Subscriptions
              </h2>
              
              <div className="overflow-x-auto">
                <table aria-label="Subscription &amp; Plans" className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">PG / Owner</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Plan & Billing</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Dates</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Status</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Manage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { pg: 'Sunshine Boys PG', owner: 'Rahul Sharma', plan: 'Professional', type: 'Yearly', start: '01 Jan 2026', expiry: '31 Dec 2026', status: 'Active' },
                      { pg: 'Comfort Girls PG', owner: 'Neha Verma', plan: 'Basic', type: 'Monthly', start: '01 Oct 2026', expiry: '31 Oct 2026', status: 'Trial' },
                      { pg: 'Elite Stay Co-ed', owner: 'Amit Singh', plan: 'Enterprise', type: 'Yearly', start: '15 Aug 2025', expiry: '14 Aug 2026', status: 'Grace' },
                      { pg: 'Student Nest PG', owner: 'Vikas Kumar', plan: 'Basic', type: 'Monthly', start: '01 Aug 2026', expiry: '31 Aug 2026', status: 'Suspended' },
                    ].map((sub, i) => (
                      <tr key={i} className="hover:bg-page motion-safe:transition-colors">
                        <td className="py-4 px-4">
                          <div className="font-bold text-text-primary">{sub.pg}</div>
                          <div className="text-xs text-text-secondary font-medium">{sub.owner}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-bold text-text-primary">{sub.plan}</div>
                          <div className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">{sub.type} Auto-renew</div>
                        </td>
                        <td className="py-4 px-4 text-sm font-medium text-text-secondary">
                          {sub.start} <br/> <span className="text-danger font-bold">Exp: {sub.expiry}</span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className={`inline-flex items-center justify-center px-3 py-1 rounded-lg text-xs font-bold ${
                            sub.status === 'Active' ? 'bg-success-bg text-success' : 
                            sub.status === 'Trial' ? 'bg-info-bg text-info' : 
                            sub.status === 'Grace' ? 'bg-warning-bg text-text-primary' : 
                            'bg-danger-bg text-danger'
                          }`}>
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <select disabled aria-label={`Manage ${sub.pg} (unavailable)`} className="bg-page border border-border text-sm font-bold text-text-primary px-3 py-1.5 rounded-lg outline-none focus:ring-2 focus:ring-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                             <option>Manage...</option>
                             <option>Upgrade Plan</option>
                             <option>Downgrade Plan</option>
                             <option>Add Grace Period (+7 Days)</option>
                             <option>Suspend Account</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
  );
}
