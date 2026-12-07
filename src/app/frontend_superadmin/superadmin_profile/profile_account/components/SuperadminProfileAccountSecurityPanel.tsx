// Source-preserved local view; live service contract is not verified.
'use client';
import { useId } from 'react';
import { Shield, Key, Smartphone, Lock } from 'lucide-react';
export function SuperadminProfileAccountSecurityPanel(){
 const id=useId();
 return (
  <div className="space-y-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
    
    {/* Change Password */}
    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
      <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
        <Key className="w-6 h-6 text-warning" /> Change Password
      </h2>
      <p role="status" className="mb-4 text-sm text-text-secondary">Password and authentication changes require a verified server service. No password is collected here.</p>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-2 max-w-md">
          <label htmlFor={id+'-current'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">Current Password</label>
          <input id={id+'-current'} disabled type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-primary motion-safe:transition-all font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
        </div>
        <div className="space-y-2 max-w-md">
          <label htmlFor={id+'-new'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">New Password</label>
          <input id={id+'-new'} disabled type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-primary motion-safe:transition-all font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
        </div>
        <div className="space-y-2 max-w-md">
          <label htmlFor={id+'-confirm'} className="text-sm font-bold text-text-secondary uppercase tracking-wider">Confirm New Password</label>
          <input id={id+'-confirm'} disabled type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-primary motion-safe:transition-all font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
        </div>
        <div className="pt-2">
          <button disabled title="Unavailable: verified service required" type="button" className="bg-page border border-border hover:border-border-focus hover:text-text-primary text-text-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            Update Password
          </button>
        </div>
      </form>
    </div>

    {/* 2FA & Security Settings */}
    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
      <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
        <Shield className="w-6 h-6 text-success" /> Two-Factor Authentication (2FA) & Security
      </h2>
      <div className="space-y-6">
        <div className="flex items-start justify-between p-5 bg-success-bg border border-success rounded-2xl">
          <div className="flex gap-4">
            <div className="p-3 bg-success-bg rounded-xl text-success h-fit">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-success text-lg mb-1">Authenticator App</h3>
              <p className="text-sm text-text-secondary font-medium max-w-md">Example TOTP setup; actual enrollment is not verified. Secure your account with TOTP (Time-based One Time Password) using Google Authenticator or Authy.</p>
            </div>
          </div>
          <button disabled title="Unavailable: verified service required" className="bg-success-bg text-text-primary border border-success px-4 py-2 rounded-xl font-bold shadow-sm hover:bg-overlay motion-safe:transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            Sample: enabled
          </button>
        </div>

        <div className="flex items-start justify-between p-5 bg-page border border-border rounded-2xl">
          <div className="flex gap-4">
            <div className="p-3 bg-card border border-border rounded-xl text-text-primary h-fit">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-text-primary text-lg mb-1">Strict IP Binding</h3>
              <p className="text-sm text-text-secondary font-medium max-w-md">Only allow logins from recognized whitelisted IP addresses.</p>
            </div>
          </div>
          <button disabled title="Unavailable: verified service required" className="bg-page border border-border hover:bg-primary-subtle hover:border-border-focus text-text-primary hover:text-text-primary px-4 py-2 rounded-xl font-bold motion-safe:transition-all shrink-0 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            Enable
          </button>
        </div>
      </div>
    </div>
  </div>
 );
}
