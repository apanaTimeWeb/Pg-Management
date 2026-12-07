// Source-preserved local view; live service contract is not verified.
'use client';
import { Database, FileArchive, RotateCcw, AlertTriangle } from 'lucide-react';
export function SuperadminBackupsRecoveryRestorePanel(){
 return (
  <div className="bg-card border border-danger rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-danger-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-danger mb-6 border-b border-danger pb-4 flex items-center gap-2 relative z-10">
      <RotateCcw className="w-6 h-6" /> Restore System
    </h2>
    <div className="space-y-6 relative z-10">
      <div className="p-5 bg-danger-bg border border-danger rounded-2xl flex items-start gap-3">
        <AlertTriangle className="w-6 h-6 text-danger shrink-0" />
        <div>
          <h3 className="font-bold text-danger">Warning: Destructive Action</h3>
          <p className="text-sm text-text-primary font-medium mt-1">Restoring from a backup will overwrite the current live database and files. Any changes made after the selected backup date will be permanently lost.</p>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Select Backup to Restore</label>
        <select className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-danger font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <option>Today, 00:00 AM - Full System (6.5 GB)</option>
          <option>Yesterday, 00:00 AM - Full System (6.4 GB)</option>
          <option>2 Oct 2026, 14:20 PM - Database Only (245 MB)</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Upload Backup File (Optional)</label>
        <div className="border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-danger hover:bg-danger-bg motion-safe:transition-colors cursor-pointer group">
           <FileArchive className="w-10 h-10 text-text-secondary group-hover:text-danger mx-auto mb-3 motion-safe:transition-colors" />
           <p className="font-bold text-text-primary group-hover:text-danger motion-safe:transition-colors">Drag and drop a .tar.gz or .sql file here</p>
           <p className="text-sm text-text-secondary mt-1">or click to browse from your computer</p>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-border mt-8">
        <button disabled title="Unavailable: verified service required" className="bg-danger-bg hover:bg-overlay text-text-primary border border-danger px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <RotateCcw className="w-5 h-5" /> Confirm & Restore Data
        </button>
      </div>
    </div>
  </div>
 );
}
