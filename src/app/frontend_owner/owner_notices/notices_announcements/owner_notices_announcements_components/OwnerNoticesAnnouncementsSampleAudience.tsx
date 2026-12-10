'use client';

import { Users, UserCheck, UtensilsCrossed, Eye } from 'lucide-react';
import type { OwnerNoticesAnnouncementsSampleForm, OwnerNoticesAnnouncementsSampleView } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsSampleTypes';

/** Original sample audience presentation. */
export function OwnerNoticesAnnouncementsSampleAudience({ formData, setFormData, setViewState }: { formData: OwnerNoticesAnnouncementsSampleForm; setFormData: (value: OwnerNoticesAnnouncementsSampleForm) => void; setViewState: (view: OwnerNoticesAnnouncementsSampleView) => void }) {
  return (
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm animate-in fade-in slide-in-from-right-4 duration-300 max-w-3xl mx-auto">
            <h2 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
              <span className="bg-[#F5A623] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span> 
              Select Target Audience
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                { id: 'All Students', icon: Users, desc: 'Broadcast to everyone living in PG' },
                { id: 'Selected Students', icon: UserCheck, desc: 'Pick specific rooms or students' },
                { id: 'All Staff', icon: Users, desc: 'Broadcast to all employees' },
                { id: 'Managers', icon: UserCheck, desc: 'Send to branch managers only' },
                { id: 'Cooks', icon: UtensilsCrossed, desc: 'Send to kitchen staff only' },
              ].map(aud => {
                const Icon = aud.icon;
                return (
                  <label key={aud.id} className={`flex items-start gap-4 p-4 border rounded-2xl cursor-pointer transition-all ${formData.audience === aud.id ? 'border-[#F5A623] bg-[#F5A623]/5' : 'border-border hover:border-border'}`}>
                    <input 
                      type="radio" 
                      name="audience" 
                      className="mt-1 accent-[#F5A623]" 
                      checked={formData.audience === aud.id}
                      onChange={() => setFormData({...formData, audience: aud.id})}
                    />
                    <div>
                      <h4 className="font-bold text-primary flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[var(--text-disabled)]" /> {aud.id}
                      </h4>
                      <p className="text-xs text-[var(--text-disabled)] mt-1">{aud.desc}</p>
                    </div>
                  </label>
                )
              })}
            </div>
            <div className="pt-4 border-t border-border/50 flex justify-between">
              <button 
                onClick={() => setViewState('create')}
                className="text-[var(--text-disabled)] font-bold px-4 py-2 hover:bg-page rounded-xl transition-colors"
              >
                Back
              </button>
              <button 
                onClick={() => setViewState('preview')}
                className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-6 py-2.5 rounded-xl font-bold transition-colors"
              >
                Next: Preview Notice <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
  );
}
