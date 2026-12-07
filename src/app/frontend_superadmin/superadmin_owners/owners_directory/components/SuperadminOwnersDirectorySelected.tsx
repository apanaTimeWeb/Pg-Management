'use client';
import { Edit, CheckCircle, ShieldAlert, Trash2, Key, PowerOff, Mail, History } from 'lucide-react';
import type { SuperadminOwnersDirectorySelectedProps } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/superadmin_owners_directory_preview.types';
export function SuperadminOwnersDirectorySelected({ selectedOwner, setSelectedOwner }: SuperadminOwnersDirectorySelectedProps) {
  return (
            <div className="bg-card border border-border/50 rounded-3xl shadow-sm motion-safe:animate-in motion-safe:slide-in-from-right-8 motion-safe:duration-slow flex flex-col min-h-[600px]">
              <div className="p-6 border-b border-border/50 flex items-center justify-between bg-bg-page/50">
                <div className="flex items-center gap-4">
                  <button onClick={() => setSelectedOwner(null)} className="px-3 py-1.5 border border-border/50 bg-card rounded-xl text-sm font-bold text-secondary hover:text-primary motion-safe:transition-colors">Back</button>
                  <h2 className="text-xl font-black text-primary">Admin Profile</h2>
                </div>
              </div>
              <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-6">
                    <div className="bg-bg-page border border-border/50 p-6 rounded-3xl flex flex-col items-center text-center">
                       <div className="w-24 h-24 rounded-full bg-info-bg text-info flex items-center justify-center font-black text-4xl mb-4">
                          {selectedOwner.name.charAt(0)}
                       </div>
                       <h3 className="text-2xl font-black text-primary">{selectedOwner.name}</h3>
                       <span className="text-sm font-bold text-secondary mt-1">{selectedOwner.id}</span>
                       <span className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                          selectedOwner.status === 'Active' ? 'bg-success-bg text-success' : 'bg-danger-bg text-danger'
                        }`}>
                          {selectedOwner.status}
                        </span>
                    </div>
                    <div className="bg-bg-page border border-border/50 p-6 rounded-3xl space-y-4">
                       <h4 className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">Account Details</h4>
                       <div className="flex justify-between border-b border-border/50 pb-2"><span className="text-sm text-secondary font-medium">Mobile</span> <span className="text-sm font-bold text-primary">{selectedOwner.mobile}</span></div>
                       <div className="flex justify-between border-b border-border/50 pb-2"><span className="text-sm text-secondary font-medium">Email</span> <span className="text-sm font-bold text-primary">{selectedOwner.email}</span></div>
                       <div className="flex justify-between border-b border-border/50 pb-2"><span className="text-sm text-secondary font-medium">Associated PG</span> <span className="text-sm font-bold text-theme-primary">{selectedOwner.pg}</span></div>
                       <div className="flex justify-between"><span className="text-sm text-secondary font-medium">Subscription</span> <span className="text-sm font-bold text-primary">{selectedOwner.plan} Plan</span></div>
                    </div>
                 </div>
                 <div className="space-y-6">
                    <div className="bg-bg-page border border-border/50 p-6 rounded-3xl">
                       <h4 className="text-xs font-bold text-secondary uppercase tracking-wider mb-4">Quick Administrative Actions</h4>
                       <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          <button type="button" disabled aria-disabled="true" className="flex flex-col items-center gap-2 p-4 bg-card border border-info/30 rounded-2xl hover:bg-info-bg text-info font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"><Edit className="w-5 h-5"/> Edit Profile</button>
                          {selectedOwner.status !== 'Active' && <button type="button" disabled aria-disabled="true" className="flex flex-col items-center gap-2 p-4 bg-card border border-success/30 rounded-2xl hover:bg-success-bg text-success font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"><CheckCircle className="w-5 h-5"/> Activate</button>}
                          {selectedOwner.status === 'Active' && <button type="button" disabled aria-disabled="true" className="flex flex-col items-center gap-2 p-4 bg-card border border-warning/30 rounded-2xl hover:bg-warning-bg text-warning font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"><ShieldAlert className="w-5 h-5"/> Suspend</button>}
                          <button type="button" disabled aria-disabled="true" className="flex flex-col items-center gap-2 p-4 bg-card border border-danger/30 rounded-2xl hover:bg-danger-bg text-danger font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"><Trash2 className="w-5 h-5"/> Delete Admin</button>
                          <button type="button" disabled aria-disabled="true" className="flex flex-col items-center gap-2 p-4 bg-card border border-purple/30 rounded-2xl hover:bg-purple-bg text-purple font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"><Key className="w-5 h-5"/> Reset Password</button>
                          <button type="button" disabled aria-disabled="true" className="flex flex-col items-center gap-2 p-4 bg-card border border-secondary/30 rounded-2xl hover:bg-bg-page text-secondary font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"><PowerOff className="w-5 h-5"/> Force Logout</button>
                          <button type="button" disabled aria-disabled="true" className="flex flex-col items-center gap-2 p-4 bg-card border border-success/30 rounded-2xl hover:bg-success-bg text-success font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"><Mail className="w-5 h-5"/> Verify Contact</button>
                          <button type="button" disabled aria-disabled="true" className="flex flex-col items-center gap-2 p-4 bg-card border border-theme-primary/30 rounded-2xl hover:bg-primary-subtle text-theme-primary font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"><History className="w-5 h-5"/> View Activity</button>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
  );
}
