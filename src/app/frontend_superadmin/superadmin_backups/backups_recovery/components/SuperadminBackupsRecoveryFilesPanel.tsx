// Source-preserved local view; live service contract is not verified.
'use client';
import { FileArchive, Download } from 'lucide-react';
export function SuperadminBackupsRecoveryFilesPanel(){
 return (
  <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-warning-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
      <FileArchive className="w-6 h-6 text-warning" /> File System Backup
    </h2>
    <div className="space-y-6 relative z-10">
      <p className="text-secondary font-medium">Backup uploaded user documents, tenant KYC files, owner agreements, and system configuration files.</p>
      
      <div className="space-y-4">
        <label className="flex items-center justify-between p-4 bg-bg-page rounded-2xl border border-border/50 hover:border-theme-primary/30 cursor-pointer motion-safe:transition-colors group">
          <div className="flex items-center gap-4">
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-theme-primary focus:ring-theme-primary bg-bg-card" />
            <div>
              <p className="font-bold text-primary group-hover:text-theme-primary motion-safe:transition-colors">User Uploads (KYC, IDs, Photos)</p>
              <p className="text-xs text-secondary font-medium mt-1">/storage/uploads/kyc</p>
            </div>
          </div>
          <span className="text-sm font-bold text-secondary">~4.2 GB</span>
        </label>
        
        <label className="flex items-center justify-between p-4 bg-bg-page rounded-2xl border border-border/50 hover:border-theme-primary/30 cursor-pointer motion-safe:transition-colors group">
          <div className="flex items-center gap-4">
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-theme-primary focus:ring-theme-primary bg-bg-card" />
            <div>
              <p className="font-bold text-primary group-hover:text-theme-primary motion-safe:transition-colors">Agreements & Invoices</p>
              <p className="text-xs text-secondary font-medium mt-1">/storage/documents/legal</p>
            </div>
          </div>
          <span className="text-sm font-bold text-secondary">~1.8 GB</span>
        </label>
        
        <label className="flex items-center justify-between p-4 bg-bg-page rounded-2xl border border-border/50 hover:border-theme-primary/30 cursor-pointer motion-safe:transition-colors group">
          <div className="flex items-center gap-4">
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-theme-primary focus:ring-theme-primary bg-bg-card" />
            <div>
              <p className="font-bold text-primary group-hover:text-theme-primary motion-safe:transition-colors">App Configuration & Logs</p>
              <p className="text-xs text-secondary font-medium mt-1">/config & /var/logs</p>
            </div>
          </div>
          <span className="text-sm font-bold text-secondary">~500 MB</span>
        </label>
      </div>

      <div className="flex gap-4 pt-4 border-t border-border/50">
        <button disabled title="Unavailable: verified service required" className="bg-theme-primary hover:bg-theme-primary-hover text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg">
          <Download className="w-5 h-5" /> Backup Selected Files
        </button>
      </div>
    </div>
  </div>
 );
}
