'use client';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { maskSuperadminOwnersDirectoryPhone, maskSuperadminOwnersDirectoryEmail } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/utils/superadmin_owners_directory_contact.utils';
import type { SuperadminOwnersDirectoryPendingListProps } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/superadmin_owners_directory_preview.types';
export function SuperadminOwnersDirectoryPendingList({ dummyPending }: SuperadminOwnersDirectoryPendingListProps) {
  return (
            <div className="bg-card border border-border rounded-3xl shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow overflow-hidden flex flex-col h-full p-6">
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
                <Clock className="w-6 h-6 text-warning" /> Pending Onboarding Requests
              </h2>
              
              <div className="space-y-4">
                {dummyPending.length === 0 && <p role="status" className="text-sm text-text-secondary">No pending sample requests.</p>}
                {dummyPending.map(req => (
                  <div key={req.id} className="bg-page border border-border rounded-2xl p-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-warning-bg text-warning flex items-center justify-center font-black text-xl">{req.name.charAt(0)}</div>
                      <div>
                        <h3 className="font-bold text-text-primary text-lg">{req.name} <span className="text-sm text-text-primary ml-2">• {req.pg}</span></h3>
                        <div className="text-sm text-text-secondary font-medium mt-1 flex flex-wrap gap-4">
                          <span>{maskSuperadminOwnersDirectoryPhone(req.mobile)}</span>
                          <span>{maskSuperadminOwnersDirectoryEmail(req.email)}</span>
                          <span>Req: {req.requestDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 min-w-[200px]">
                      <div className="flex justify-between items-center text-xs font-bold">
                         <span className="text-text-secondary">Docs Verified:</span> 
                         {req.docsVerified ? <span className="text-success flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Yes</span> : <span className="text-danger flex items-center gap-1"><XCircle className="w-3 h-3"/> No</span>}
                      </div>
                      <div className="flex justify-between items-center text-xs font-bold">
                         <span className="text-text-secondary">Contact Verified:</span> 
                         {req.contactVerified ? <span className="text-success flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Yes</span> : <span className="text-danger flex items-center gap-1"><XCircle className="w-3 h-3"/> No</span>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                       <button type="button" disabled aria-disabled="true" className="bg-success-bg hover:bg-overlay text-text-primary border border-success px-4 py-2 rounded-xl text-sm font-bold motion-safe:transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Approve</button>
                       <button type="button" disabled aria-disabled="true" className="bg-danger-bg hover:bg-danger-bg text-danger px-4 py-2 rounded-xl text-sm font-bold motion-safe:transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Reject</button>
                       <button type="button" disabled aria-disabled="true" className="bg-card border border-border hover:bg-page px-4 py-2 rounded-xl text-sm font-bold text-text-primary motion-safe:transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Resend Invite</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
  );
}
