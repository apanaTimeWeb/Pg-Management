'use client';

import { Megaphone, Send } from 'lucide-react';
import type { OwnerNoticesAnnouncementsSampleForm, OwnerNoticesAnnouncementsSampleView } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsSampleTypes';

/** Original sample preview presentation. */
export function OwnerNoticesAnnouncementsSamplePreview({ formData, setViewState, publishNotice }: { formData: OwnerNoticesAnnouncementsSampleForm; setViewState: (view: OwnerNoticesAnnouncementsSampleView) => void; publishNotice: () => void }) {
  return (
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm animate-in fade-in slide-in-from-right-4 duration-300 max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
              <span className="bg-[#F5A623] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span> 
              Preview & Publish
            </h2>
            
            {/* The Mocked App Notification Look */}
            <div className="bg-[var(--bg-overlay)] p-6 rounded-2xl mb-8 flex justify-center">
              <div className="bg-card w-full max-w-sm rounded-2xl shadow-xl overflow-hidden border border-border">
                <div className="bg-[#1A3A5C] p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <Megaphone className="w-4 h-4 text-[#F5A623]" />
                    <span className="text-xs font-bold uppercase tracking-wider">{formData.type}</span>
                  </div>
                  <h3 className="font-bold text-lg">{formData.title || 'Untitled Notice'}</h3>
                </div>
                <div className="p-4">
                  <p className="text-secondary text-sm whitespace-pre-wrap">{formData.content || 'Your message will appear here...'}</p>
                  <p className="text-xs text-gray-400 mt-4 text-right">Just now</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-6">
              <h4 className="font-bold text-blue-800 text-sm mb-1">Publishing Details</h4>
              <p className="text-xs text-blue-600">This notice will be sent immediately to <strong>{formData.audience}</strong> via In-App Notification and Push Notification.</p>
            </div>

            <div className="pt-4 border-t border-border/50 flex justify-between">
              <button 
                onClick={() => setViewState('audience')}
                className="text-[var(--text-disabled)] font-bold px-4 py-2 hover:bg-page rounded-xl transition-colors"
              >
                Back
              </button>
              <button 
                onClick={publishNotice}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-xl font-bold transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" /> Publish Now
              </button>
            </div>
          </div>
  );
}
