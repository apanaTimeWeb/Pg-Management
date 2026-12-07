'use client';
import { useId } from 'react';
import { UserPlus, ChevronRight } from 'lucide-react';
import type { SuperadminOwnersDirectoryCreatePreviewProps } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/superadmin_owners_directory_preview.types';
export function SuperadminOwnersDirectoryCreatePreview({ createFlowSteps }: SuperadminOwnersDirectoryCreatePreviewProps) {
  const id = useId();
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-8 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <UserPlus className="w-6 h-6 text-success" /> Admin Onboarding Flow
              </h2>
              
              <div className="relative z-10 w-full space-y-8">
                
                {/* Stepper */}
                <div role="list" aria-label="Onboarding steps" className="flex flex-wrap items-start justify-between gap-4 relative mb-12">
                   <div aria-hidden="true" className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2 z-0"></div>
                   {createFlowSteps.map((step, i) => (
                     <div key={i} role="listitem" aria-current={i === 0 ? "step" : undefined} className="relative z-10 flex flex-col items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${i === 0 ? 'bg-primary-subtle text-text-primary ring-2 ring-border-focus' : 'bg-page text-text-secondary border border-border'}`}>
                           {i + 1}
                        </div>
                        <span className={`text-xs font-bold ${i === 0 ? 'text-text-primary' : 'text-text-secondary'}`}>{step}</span>
                     </div>
                   ))}
                </div>

                {/* Step 1 Form */}
                <div className="bg-page border border-border rounded-2xl p-6 space-y-6">
                  <h3 className="font-black text-lg text-text-primary mb-4">Step 1: Create Account Details</h3>
                  <div className="flex flex-col gap-6">
                    <div className="space-y-2">
                      <label htmlFor={`${id}-name`} className="text-xs font-bold text-text-secondary uppercase tracking-wider">Full Name</label>
                      <input id={`${id}-name`} autoComplete="name" type="text" placeholder="e.g. Rahul Sharma" className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-border-focus font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor={`${id}-phone`} className="text-xs font-bold text-text-secondary uppercase tracking-wider">Mobile Number</label>
                      <input id={`${id}-phone`} autoComplete="tel" type="tel" placeholder="+91" className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-border-focus font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor={`${id}-email`} className="text-xs font-bold text-text-secondary uppercase tracking-wider">Email Address</label>
                      <input id={`${id}-email`} autoComplete="email" type="email" placeholder="owner@pg.com" className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-border-focus font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <button type="button" disabled aria-disabled="true" className="bg-primary-subtle hover:bg-overlay text-text-primary border border-border px-8 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                      Next Step <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
  );
}
