// Source-preserved local view; live service contract is not verified.
'use client';
import { Clock, Cloud, CheckCircle, Play, Save } from 'lucide-react';
export function SuperadminBackupsRecoveryScheduledPanel(){
 return (
  <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center justify-between relative z-10">
      <div className="flex items-center gap-2"><Clock className="w-6 h-6 text-success" /> Scheduled Backups</div>
      <div className="flex items-center gap-2 text-sm font-bold text-success bg-success-bg px-3 py-1.5 rounded-xl border border-success/20">
        <CheckCircle className="w-4 h-4" /> Active
      </div>
    </h2>
    <div className="space-y-6 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-secondary uppercase tracking-wider">Backup Frequency</label>
          <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-theme-primary font-medium text-primary cursor-pointer">
            <option>Every 12 Hours</option>
            <option selected>Daily at Midnight (00:00)</option>
            <option>Weekly on Sunday</option>
            <option>Monthly</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-secondary uppercase tracking-wider">Retention Policy</label>
          <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-theme-primary font-medium text-primary cursor-pointer">
            <option>Keep last 7 backups</option>
            <option selected>Keep last 30 backups</option>
            <option>Keep for 6 months</option>
            <option>Never delete</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-secondary uppercase tracking-wider">Cloud Sync Destination</label>
        <div className="flex items-center gap-4 p-4 bg-bg-page rounded-2xl border border-border/50">
          <Cloud className="w-6 h-6 text-info" />
          <div className="flex-1">
            <p className="font-bold text-primary">AWS S3 Bucket</p>
            <p className="text-xs text-secondary font-medium mt-0.5">s3://smartpg-backups-prod</p>
          </div>
          <button disabled title="Unavailable: verified service required" className="text-theme-primary font-bold text-sm hover:underline">Change</button>
        </div>
      </div>

      <div className="flex gap-4 pt-4 border-t border-border/50">
        <button disabled title="Unavailable: verified service required" className="bg-theme-primary hover:bg-theme-primary-hover text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg">
          <Save className="w-5 h-5" /> Save Schedule
        </button>
        <button disabled title="Unavailable: verified service required" className="bg-bg-page border border-border hover:border-theme-primary hover:text-theme-primary text-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all">
          <Play className="w-5 h-5" /> Run Now
        </button>
      </div>
    </div>
  </div>
 );
}
