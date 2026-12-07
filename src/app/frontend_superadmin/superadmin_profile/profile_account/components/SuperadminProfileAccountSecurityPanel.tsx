// Source-preserved local view; live service contract is not verified.
'use client';
import { Shield, Key, Smartphone, Lock } from 'lucide-react';
export function SuperadminProfileAccountSecurityPanel(){
 return (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    
    {/* Change Password */}
    <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm">
      <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2">
        <Key className="w-6 h-6 text-warning" /> Change Password
      </h2>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-2 max-w-md">
          <label className="text-sm font-bold text-secondary uppercase tracking-wider">Current Password</label>
          <input disabled type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-theme-primary transition-all font-medium" />
        </div>
        <div className="space-y-2 max-w-md">
          <label className="text-sm font-bold text-secondary uppercase tracking-wider">New Password</label>
          <input disabled type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-theme-primary transition-all font-medium" />
        </div>
        <div className="space-y-2 max-w-md">
          <label className="text-sm font-bold text-secondary uppercase tracking-wider">Confirm New Password</label>
          <input disabled type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-theme-primary transition-all font-medium" />
        </div>
        <div className="pt-2">
          <button disabled title="Unavailable: verified service required" type="button" className="bg-bg-page border border-border hover:border-theme-primary hover:text-theme-primary text-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all">
            Update Password
          </button>
        </div>
      </form>
    </div>

    {/* 2FA & Security Settings */}
    <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm">
      <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2">
        <Shield className="w-6 h-6 text-success" /> Two-Factor Authentication (2FA) & Security
      </h2>
      <div className="space-y-6">
        <div className="flex items-start justify-between p-5 bg-success-bg border border-success/30 rounded-2xl">
          <div className="flex gap-4">
            <div className="p-3 bg-success-bg rounded-xl text-success h-fit">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-success text-lg mb-1">Authenticator App</h3>
              <p className="text-sm text-secondary font-medium max-w-md">Secure your account with TOTP (Time-based One Time Password) using Google Authenticator or Authy.</p>
            </div>
          </div>
          <button disabled title="Unavailable: verified service required" className="bg-success text-white px-4 py-2 rounded-xl font-bold shadow-sm hover:bg-success/90 transition-colors shrink-0">
            Enabled
          </button>
        </div>

        <div className="flex items-start justify-between p-5 bg-bg-page border border-border/50 rounded-2xl">
          <div className="flex gap-4">
            <div className="p-3 bg-card border border-border/50 rounded-xl text-primary h-fit">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-lg mb-1">Strict IP Binding</h3>
              <p className="text-sm text-secondary font-medium max-w-md">Only allow logins from recognized whitelisted IP addresses.</p>
            </div>
          </div>
          <button disabled title="Unavailable: verified service required" className="bg-bg-page border border-border hover:bg-primary-subtle hover:border-theme-primary/30 text-primary hover:text-theme-primary px-4 py-2 rounded-xl font-bold transition-all shrink-0">
            Enable
          </button>
        </div>
      </div>
    </div>
  </div>
 );
}
