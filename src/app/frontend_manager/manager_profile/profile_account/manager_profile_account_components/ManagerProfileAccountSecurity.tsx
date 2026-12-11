'use client';
import React from 'react';
import { Key, AlertTriangle } from 'lucide-react';

export default function ManagerProfileAccountSecurity() {
  return (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                
                <div>
                  <h3 className="text-lg font-bold text-primary mb-1 flex items-center gap-2">
                    <Key className="w-5 h-5 text-indigo-600" /> Change Password
                  </h3>
                  <p className="text-secondary text-sm mb-6">Ensure your account is using a long, random password to stay secure.</p>
                  
                  <div className="space-y-5 max-w-md">
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-secondary">Current Password</label>
                      <input aria-label="Current Password" 
                        type="password" 
                        placeholder="••••••••" 
                        className="w-full px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-medium text-primary focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-secondary">New Password</label>
                      <input aria-label="New Password" 
                        type="password" 
                        placeholder="••••••••" 
                        className="w-full px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-medium text-primary focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-secondary">Confirm New Password</label>
                      <input aria-label="Confirm New Password" 
                        type="password" 
                        placeholder="••••••••" 
                        className="w-full px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-medium text-primary focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all w-full md:w-auto">
                      Update Password
                    </button>
                  </div>
                </div>

                <div className="border-t border-border/50 pt-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-orange-50/50 p-5 rounded-2xl border border-orange-100">
                    <div>
                      <h3 className="text-md font-bold text-orange-800 mb-1 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" /> Forgot Password / Reset
                      </h3>
                      <p className="text-orange-700/80 text-sm">If you&apos;ve forgotten your password or need a reset link sent to your registered email.</p>
                    </div>
                    <button className="bg-orange-100 hover:bg-orange-200 text-orange-800 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all whitespace-nowrap">
                      Send Reset Link
                    </button>
                  </div>
                </div>
              </div>
  );
}
