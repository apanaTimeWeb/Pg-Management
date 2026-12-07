'use client';
import { useId } from 'react';
import { ShieldCheck } from 'lucide-react';

export function SuperadminSettingsConfigurationSecurityPreview() {
  const id=useId();
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-danger-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <ShieldCheck className="w-6 h-6 text-danger" /> Security & Access Controls
              </h2>
              
              <div className="flex flex-col gap-6 relative z-10">
                <p role="status" className="text-sm text-text-secondary">Policy preview only. Selections are not persisted and cannot enforce password, session, OTP or IP policy.</p>
                <div className="space-y-2">
                  <label htmlFor={id+'-password'} className="text-xs font-bold text-text-secondary uppercase tracking-wider">Password Policy</label>
                  <select id={id+'-password'} className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-danger font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>Strong (Min 8 chars, 1 Uppercase, 1 Number, 1 Symbol)</option>
                    <option>Medium (Min 8 chars, 1 Number)</option>
                    <option>Basic (Min 6 chars)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor={id+'-session'} className="text-xs font-bold text-text-secondary uppercase tracking-wider">Session Timeout (Idle time)</label>
                  <select id={id+'-session'} className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-danger font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>15 Minutes</option>
                    <option>30 Minutes</option>
                    <option>1 Hour</option>
                    <option>12 Hours</option>
                    <option>Never</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor={id+'-attempt'} className="text-xs font-bold text-text-secondary uppercase tracking-wider">Login Attempt Limit</label>
                  <select id={id+'-attempt'} className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-danger font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>3 Attempts</option>
                    <option>5 Attempts</option>
                    <option>10 Attempts</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor={id+'-lockout'} className="text-xs font-bold text-text-secondary uppercase tracking-wider">Account Lockout Duration</label>
                  <select id={id+'-lockout'} className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-danger font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>15 Minutes</option>
                    <option>1 Hour</option>
                    <option>24 Hours</option>
                    <option>Require Admin Unlock</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor={id+'-otp'} className="text-xs font-bold text-text-secondary uppercase tracking-wider">OTP Settings (Length)</label>
                  <select id={id+'-otp'} className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-danger font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>4 Digits</option>
                    <option>6 Digits</option>
                  </select>
                </div>
                
                <div className="md:col-span-2 pt-4 border-t border-border space-y-4">
                  <label className="flex items-center justify-between p-4 bg-page rounded-2xl border border-border hover:border-danger cursor-pointer motion-safe:transition-colors group">
                    <div>
                      <p className="font-bold text-text-primary group-hover:text-danger motion-safe:transition-colors">Enforce Two-Factor Authentication (2FA)</p>
                      <p className="text-xs text-text-secondary font-medium mt-1">Require all Admins and Managers to use 2FA to login.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-6 h-6 rounded border-border text-danger focus:ring-danger bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-page rounded-2xl border border-border hover:border-danger cursor-pointer motion-safe:transition-colors group">
                    <div>
                      <p className="font-bold text-text-primary group-hover:text-danger motion-safe:transition-colors">Device & Session Controls</p>
                      <p className="text-xs text-text-secondary font-medium mt-1">Restrict users from logging in on multiple devices simultaneously.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-6 h-6 rounded border-border text-danger focus:ring-danger bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-page rounded-2xl border border-border hover:border-danger cursor-pointer motion-safe:transition-colors group">
                    <div>
                      <p className="font-bold text-text-primary group-hover:text-danger motion-safe:transition-colors">IP Restrictions</p>
                      <p className="text-xs text-text-secondary font-medium mt-1">Block logins from unusual locations automatically.</p>
                    </div>
                    <input type="checkbox" className="w-6 h-6 rounded border-border text-danger focus:ring-danger bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                  </label>
                </div>
              </div>
            </div>
  );
}
