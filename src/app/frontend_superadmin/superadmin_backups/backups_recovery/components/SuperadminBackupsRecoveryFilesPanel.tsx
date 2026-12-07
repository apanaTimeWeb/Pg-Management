// Source-preserved local view; live service contract is not verified.
'use client';
import { FileArchive, Download } from 'lucide-react';
export function SuperadminBackupsRecoveryFilesPanel(){
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-warning-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
      <FileArchive className="w-6 h-6 text-warning" /> File System Backup
    </h2>
    <div className="space-y-6 relative z-10">
      <p className="text-text-secondary font-medium">Backup uploaded user documents, tenant KYC files, owner agreements, and system configuration files.</p>
      
      <div className="space-y-4">
        <label className="flex items-center justify-between p-4 bg-page rounded-2xl border border-border hover:border-border-focus cursor-pointer motion-safe:transition-colors group">
          <div className="flex items-center gap-4">
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-text-primary focus:ring-border-focus bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
            <div>
              <p className="font-bold text-text-primary group-hover:text-text-primary motion-safe:transition-colors">User Uploads (KYC, IDs, Photos)</p>
              <p className="text-xs text-text-secondary font-medium mt-1">/storage/uploads/kyc</p>
            </div>
          </div>
          <span className="text-sm font-bold text-text-secondary">~4.2 GB</span>
        </label>
        
        <label className="flex items-center justify-between p-4 bg-page rounded-2xl border border-border hover:border-border-focus cursor-pointer motion-safe:transition-colors group">
          <div className="flex items-center gap-4">
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-text-primary focus:ring-border-focus bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
            <div>
              <p className="font-bold text-text-primary group-hover:text-text-primary motion-safe:transition-colors">Agreements & Invoices</p>
              <p className="text-xs text-text-secondary font-medium mt-1">/storage/documents/legal</p>
            </div>
          </div>
          <span className="text-sm font-bold text-text-secondary">~1.8 GB</span>
        </label>
        
        <label className="flex items-center justify-between p-4 bg-page rounded-2xl border border-border hover:border-border-focus cursor-pointer motion-safe:transition-colors group">
          <div className="flex items-center gap-4">
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-text-primary focus:ring-border-focus bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
            <div>
              <p className="font-bold text-text-primary group-hover:text-text-primary motion-safe:transition-colors">App Configuration & Logs</p>
              <p className="text-xs text-text-secondary font-medium mt-1">/config & /var/logs</p>
            </div>
          </div>
          <span className="text-sm font-bold text-text-secondary">~500 MB</span>
        </label>
      </div>

      <div className="flex gap-4 pt-4 border-t border-border">
        <button disabled title="Unavailable: verified service required" className="bg-primary-subtle hover:bg-overlay text-text-primary border border-border px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <Download className="w-5 h-5" /> Backup Selected Files
        </button>
      </div>
    </div>
  </div>
 );
}
