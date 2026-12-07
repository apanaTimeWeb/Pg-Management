'use client';
import { UserPlus, ChevronRight } from 'lucide-react';
import type { SuperadminOwnersDirectoryCreatePreviewProps } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/superadmin_owners_directory_preview.types';
export function SuperadminOwnersDirectoryCreatePreview({ createFlowSteps }: SuperadminOwnersDirectoryCreatePreviewProps) {
  return (
            <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-primary mb-8 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
                <UserPlus className="w-6 h-6 text-success" /> Admin Onboarding Flow
              </h2>
              
              <div className="relative z-10 w-full space-y-8">
                
                {/* Stepper */}
                <div className="flex items-center justify-between relative mb-12">
                   <div className="absolute top-1/2 left-0 right-0 h-1 bg-border/50 -translate-y-1/2 z-0"></div>
                   {createFlowSteps.map((step, i) => (
                     <div key={i} className="relative z-10 flex flex-col items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${i === 0 ? 'bg-theme-primary text-white ring-4 ring-theme-primary/20' : 'bg-bg-page text-secondary border border-border/50'}`}>
                           {i + 1}
                        </div>
                        <span className={`text-xs font-bold ${i === 0 ? 'text-theme-primary' : 'text-secondary'}`}>{step}</span>
                     </div>
                   ))}
                </div>

                {/* Step 1 Form */}
                <div className="bg-bg-page border border-border/50 rounded-2xl p-6 space-y-6">
                  <h3 className="font-black text-lg text-primary mb-4">Step 1: Create Account Details</h3>
                  <div className="flex flex-col gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-secondary uppercase tracking-wider">Full Name</label>
                      <input type="text" placeholder="e.g. Rahul Sharma" className="w-full px-4 py-3 bg-card border border-border/50 rounded-xl focus:ring-2 focus:ring-theme-primary font-medium text-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-secondary uppercase tracking-wider">Mobile Number</label>
                      <input type="text" placeholder="+91" className="w-full px-4 py-3 bg-card border border-border/50 rounded-xl focus:ring-2 focus:ring-theme-primary font-medium text-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-secondary uppercase tracking-wider">Email Address</label>
                      <input type="email" placeholder="owner@pg.com" className="w-full px-4 py-3 bg-card border border-border/50 rounded-xl focus:ring-2 focus:ring-theme-primary font-medium text-primary" />
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <button type="button" disabled aria-disabled="true" className="bg-theme-primary hover:bg-theme-primary-hover text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed">
                      Next Step <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
  );
}
