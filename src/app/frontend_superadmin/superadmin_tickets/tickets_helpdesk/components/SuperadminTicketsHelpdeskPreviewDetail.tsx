'use client';
import { AlertCircle, ArrowRightCircle, CheckCircle, Paperclip, Send } from 'lucide-react';
import type { SuperadminTicketsHelpdeskPreviewDetailProps } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/superadmin_tickets_helpdesk_preview_detail.types';

export function SuperadminTicketsHelpdeskPreviewDetail({ selectedTicket, onBack, showSourceThread }: SuperadminTicketsHelpdeskPreviewDetailProps) {
  return (
<div className="bg-card border border-border rounded-3xl shadow-sm motion-safe:animate-in motion-safe:slide-in-from-right-8 motion-safe:duration-xslow flex flex-col md:flex-row overflow-hidden min-h-[600px]">
          
          {/* Main Chat/Thread Area */}
          <div className="flex-1 flex flex-col border-r border-border">
            {/* Thread Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-page">
              <div className="flex items-center gap-4">
                <button type="button" onClick={onBack} className="text-text-secondary hover:text-text-primary motion-safe:transition-colors bg-card border border-border rounded-lg p-2 font-bold text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                   Back
                </button>
                <div>
                  <h2 className="text-xl font-black text-text-primary">{selectedTicket.subject}</h2>
                  <p className="text-sm text-text-secondary font-medium">{selectedTicket.id} • Opened {selectedTicket.date}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button type="button" disabled aria-disabled="true" className="p-2 text-success hover:bg-success-bg rounded-xl motion-safe:transition-colors tooltip disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" aria-label="Resolve Ticket (unavailable)" title="Resolve Ticket"><CheckCircle className="w-5 h-5"  aria-hidden="true"/></button>
                <button type="button" disabled aria-disabled="true" className="p-2 text-danger hover:bg-danger-bg rounded-xl motion-safe:transition-colors tooltip disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" aria-label="Escalate (unavailable)" title="Escalate"><ArrowRightCircle className="w-5 h-5"  aria-hidden="true"/></button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-page">
              {showSourceThread ? <>
              {/* User Message */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-info-bg text-info flex items-center justify-center font-bold shrink-0">R</div>
                <div className="bg-card border border-border p-4 rounded-2xl rounded-tl-sm max-w-2xl shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-primary text-sm">{selectedTicket.user}</span>
                    <span className="text-xs text-text-secondary font-medium">{selectedTicket.date}</span>
                  </div>
                  <p className="text-sm text-text-primary leading-relaxed">Hi Support, I am trying to integrate the Razorpay payment gateway but it keeps failing at the webhook verification step. Please check and assist ASAP.</p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-page border border-border rounded-lg text-xs font-bold text-text-primary">
                      <Paperclip className="w-3 h-3" /> error_log.png (preview only)
                    </div>
                  </div>
                </div>
              </div>

              {/* Internal Note */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-warning-bg text-warning flex items-center justify-center font-bold shrink-0"><AlertCircle className="w-5 h-5" /></div>
                <div className="bg-warning-bg border border-warning p-4 rounded-2xl rounded-tl-sm max-w-2xl">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-text-primary text-sm">System (Internal Note)</span>
                    <span className="text-xs text-warning font-medium">5 mins ago</span>
                  </div>
                  <p className="text-sm text-text-primary italic">Ticket automatically assigned to Tech Support Level 2 due to priority.</p>
                </div>
              </div>
              </> : <p role="status" className="text-sm text-text-secondary">No conversation fixture exists for this ticket.</p>}
            </div>

            {/* Reply Box */}
            <div className="p-4 border-t border-border bg-page">
               <div className="bg-card border border-border rounded-2xl focus-within:ring-2 focus-within:ring-border-focus focus-within:border-border-focus motion-safe:transition-all p-2">
                 <textarea disabled aria-label="Reply unavailable in preview" rows={3} placeholder="Type your reply here... (Use @ to mention staff)" className="w-full bg-transparent border-none focus:ring-0 text-sm p-2 text-text-primary resize-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"></textarea>
                 <div className="flex items-center justify-between pt-2 border-t border-border px-2 mt-2">
                    <div className="flex items-center gap-3">
                      <button type="button" disabled aria-disabled="true" aria-label="Attach file (unavailable)" className="text-text-secondary hover:text-text-primary motion-safe:transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Paperclip className="w-4 h-4"  aria-hidden="true"/></button>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-warning cursor-pointer">
                        <input disabled type="checkbox" className="rounded border-border bg-page text-warning focus:ring-warning focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                        Internal Note
                      </label>
                    </div>
                    <button type="button" disabled aria-disabled="true" className="bg-primary-subtle hover:bg-overlay text-text-primary border border-border px-5 py-2 rounded-xl font-bold flex items-center gap-2 shadow-md motion-safe:transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                      <Send className="w-4 h-4" /> Send Reply
                    </button>
                 </div>
               </div>
            </div>
          </div>

          {/* Ticket Metadata Sidebar */}
          <div className="w-full md:w-80 bg-page p-6 flex flex-col gap-6">
            <div>
              <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Ticket Properties</h3>
              <dl className="space-y-4 text-sm">
                <div><dt className="text-text-secondary">Status</dt><dd className="font-medium text-text-primary">{selectedTicket.status}</dd></div>
                <div><dt className="text-text-secondary">Priority</dt><dd className="font-medium text-text-primary">{selectedTicket.priority}</dd></div>
                <div><dt className="text-text-secondary">Category</dt><dd className="font-medium text-text-primary">{selectedTicket.category}</dd></div>
                <div><dt className="text-text-secondary">Assigned To</dt><dd className="text-text-primary">Not verified</dd></div>
              </dl>
            </div>
            
            <div className="border-t border-border pt-6">
              <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">User Information</h3>
              <div className="bg-card border border-border rounded-xl p-4">
                <p className="font-medium text-text-primary">{selectedTicket.user}</p>
                <p className="mt-2 text-sm text-text-secondary">Verified email, phone and plan are unavailable in this preview.</p>
              </div>
            </div>
          </div>

        </div>
  );
}
