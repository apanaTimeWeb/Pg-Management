// Source-preserved local view; live service contract is not verified.
'use client';
import { Megaphone, Send, Users, Edit } from 'lucide-react';
export function SuperadminCommunicationAnnouncementsAnnouncementsPanel(){
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
    
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
      <Megaphone className="w-6 h-6 text-info" /> Platform Announcements
    </h2>

    <div className="space-y-6 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-page border border-border rounded-2xl">
        <div className="space-y-4 col-span-2">
          <h3 className="font-bold text-text-primary">Create New Broadcast</h3>
          <input type="text" placeholder="Announcement Title" className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
          <textarea rows={3} placeholder="Write your message here..." className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"></textarea>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Target Audience</label>
          <select className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <option>All Users</option>
            <option>All Admins (Owners)</option>
            <option>All Managers</option>
            <option>All Students</option>
            <option>Specific PGs Only</option>
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Priority Level</label>
          <select className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <option>Standard Information</option>
            <option>High Priority / Alert</option>
            <option>Critical (Maintenence)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Start Date</label>
          <input type="date" className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">End Date</label>
          <input type="date" className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
        </div>

        <div className="col-span-2 flex justify-end pt-4 border-t border-border">
          <button disabled title="Unavailable: verified service required" className="bg-primary-subtle hover:bg-overlay text-text-primary border border-border px-8 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <Send className="w-5 h-5" /> Broadcast Now
          </button>
        </div>
      </div>

      {/* Recent Announcements List */}
      <h3 className="font-bold text-text-primary mt-8 mb-4">Active & Past Announcements</h3>
      <div className="space-y-4">
        {[
          { title: 'Scheduled Maintenance', audience: 'All Users', priority: 'Critical', active: true },
          { title: 'New App Update v14.6', audience: 'All Admins', priority: 'High', active: false },
        ].map((ann, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-page border border-border rounded-xl hover:border-info motion-safe:transition-colors">
            <div className="flex flex-col">
              <span className="font-bold text-primary text-sm flex items-center gap-2">
                {ann.title} 
                {ann.active ? <span className="bg-success-bg text-success px-2 py-0.5 rounded text-[10px]">Active</span> : <span className="bg-secondary/10 text-text-secondary px-2 py-0.5 rounded text-[10px]">Expired</span>}
              </span>
              <span className="text-xs text-text-secondary font-medium mt-1">Audience: {ann.audience} | Priority: {ann.priority}</span>
            </div>
            <button disabled title="Unavailable: verified service required" className="text-info font-bold text-xs hover:underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" aria-label="Unavailable: verified service required"><Edit className="w-4 h-4"  aria-hidden="true"/></button>
          </div>
        ))}
      </div>
    </div>
  </div>
 );
}
