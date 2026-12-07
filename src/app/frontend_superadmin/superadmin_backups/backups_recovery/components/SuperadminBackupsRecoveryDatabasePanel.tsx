// Source-preserved local view; live service contract is not verified.
'use client';
import { Database, FileArchive, Download } from 'lucide-react';
export function SuperadminBackupsRecoveryDatabasePanel(){
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
      <Database className="w-6 h-6 text-info" /> Database Backup
    </h2>
    <div className="space-y-6 relative z-10">
      <p className="text-text-secondary font-medium">Create a complete snapshot of the PostgreSQL database, including all users, owners, and transactional data.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl border border-info bg-info-bg flex items-start gap-4">
           <div className="p-3 bg-info-bg text-info rounded-xl"><Database className="w-6 h-6" /></div>
           <div>
             <h3 className="font-bold text-text-primary">Full Export</h3>
             <p className="text-sm text-text-secondary mt-1">Export schemas, structures, and all table data.</p>
             <p className="text-xs font-bold text-info mt-2">Est. Size: ~245 MB</p>
           </div>
        </div>
        <div className="p-5 rounded-2xl border border-border bg-page flex items-start gap-4 hover:border-border-focus motion-safe:transition-colors cursor-pointer">
           <div className="p-3 bg-card border border-border text-text-secondary rounded-xl"><FileArchive className="w-6 h-6" /></div>
           <div>
             <h3 className="font-bold text-text-primary">Schema Only</h3>
             <p className="text-sm text-text-secondary mt-1">Export only database structure, no user data.</p>
             <p className="text-xs font-bold text-text-secondary mt-2">Est. Size: ~2.1 MB</p>
           </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4 border-t border-border">
        <button disabled title="Unavailable: verified service required" className="bg-primary-subtle hover:bg-overlay text-text-primary border border-border px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <Download className="w-5 h-5" /> Generate Database Backup
        </button>
      </div>
    </div>
  </div>
 );
}
