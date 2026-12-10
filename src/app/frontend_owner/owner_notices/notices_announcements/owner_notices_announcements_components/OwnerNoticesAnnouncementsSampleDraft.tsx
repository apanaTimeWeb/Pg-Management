'use client';

import { ArrowRight } from 'lucide-react';
import type { OwnerNoticesAnnouncementsSampleForm, OwnerNoticesAnnouncementsSampleView } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsSampleTypes';

/** Original sample create presentation. */
export function OwnerNoticesAnnouncementsSampleDraft({ formData, setFormData, setViewState }: { formData: OwnerNoticesAnnouncementsSampleForm; setFormData: (value: OwnerNoticesAnnouncementsSampleForm) => void; setViewState: (view: OwnerNoticesAnnouncementsSampleView) => void }) {
  return (
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm animate-in fade-in slide-in-from-right-4 duration-300 max-w-3xl mx-auto">
            <h2 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
              <span className="bg-[#F5A623] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span> 
              Draft Notice Content
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Notice Type</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] outline-none"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                >
                  <option>General announcement</option>
                  <option>Fee reminder</option>
                  <option>Mess notice</option>
                  <option>Holiday</option>
                  <option>Maintenance</option>
                  <option>Water issue</option>
                  <option>Electricity shutdown</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Notice Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Wi-Fi Maintenance Tomorrow" 
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] outline-none"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Message Content</label>
                <textarea 
                  rows={5} 
                  placeholder="Write your announcement here..." 
                  className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] outline-none resize-none"
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                ></textarea>
              </div>
              <div className="pt-4 flex justify-end">
                <button 
                  onClick={() => setViewState('audience')}
                  className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-6 py-2.5 rounded-xl font-bold transition-colors"
                >
                  Next: Select Audience <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
  );
}
