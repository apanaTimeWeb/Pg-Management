// Source-preserved local view; live service contract is not verified.
'use client';
import { UploadCloud, DownloadCloud, FileSpreadsheet, AlertTriangle, Users, Building2 } from 'lucide-react';
export function SuperadminDataGovernanceRecordsImportPanel(){
 return (
  <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
      <UploadCloud className="w-6 h-6 text-info" /> Import Data
    </h2>
    
    <div className="space-y-8 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex items-start justify-between p-4 bg-bg-page rounded-2xl border border-border/50 hover:border-theme-primary/30 cursor-pointer transition-colors group">
          <div className="flex items-start gap-4">
            <input type="radio" name="importType" defaultChecked className="mt-1 w-5 h-5 rounded-full border-border text-theme-primary focus:ring-theme-primary bg-bg-card" />
            <div>
              <p className="font-bold text-primary group-hover:text-theme-primary transition-colors flex items-center gap-2"><Building2 className="w-4 h-4 text-info" /> PG Import</p>
              <p className="text-xs text-secondary font-medium mt-1">Bulk create PG properties and assignments.</p>
            </div>
          </div>
        </label>
        
        <label className="flex items-start justify-between p-4 bg-bg-page rounded-2xl border border-border/50 hover:border-theme-primary/30 cursor-pointer transition-colors group">
          <div className="flex items-start gap-4">
            <input type="radio" name="importType" className="mt-1 w-5 h-5 rounded-full border-border text-theme-primary focus:ring-theme-primary bg-bg-card" />
            <div>
              <p className="font-bold text-primary group-hover:text-theme-primary transition-colors flex items-center gap-2"><Users className="w-4 h-4 text-success" /> Users Import</p>
              <p className="text-xs text-secondary font-medium mt-1">Bulk onboard Owners, Managers, Cooks, and Students.</p>
            </div>
          </div>
        </label>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold text-secondary uppercase tracking-wider">Upload File (CSV or Excel)</label>
          <button disabled title="Unavailable: verified service required" className="text-xs font-bold text-theme-primary hover:underline flex items-center gap-1"><DownloadCloud className="w-3 h-3" /> Download Template</button>
        </div>
        <div className="border-2 border-dashed border-border/50 rounded-2xl p-10 text-center hover:border-info/50 hover:bg-info/5 transition-colors cursor-pointer group">
           <FileSpreadsheet className="w-12 h-12 text-secondary group-hover:text-info mx-auto mb-3 transition-colors" />
           <p className="font-bold text-primary group-hover:text-info transition-colors">Drag and drop your .csv or .xlsx file here</p>
           <p className="text-sm text-secondary mt-1">Maximum file size: 50MB</p>
        </div>
      </div>

      <div className="flex items-center gap-4 p-4 bg-warning-bg border border-warning/20 rounded-2xl">
        <AlertTriangle className="w-6 h-6 text-warning shrink-0" />
        <div>
          <h3 className="font-bold text-warning text-sm">Data Migration Warning</h3>
          <p className="text-xs text-secondary font-medium mt-0.5">Ensure columns exactly match the template. Incorrect mappings will cause the import process to fail.</p>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-border/50 mt-8">
        <button disabled title="Unavailable: verified service required" className="bg-theme-primary hover:bg-theme-primary-hover text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg">
          <UploadCloud className="w-5 h-5" /> Start Import Process
        </button>
      </div>
    </div>
  </div>
 );
}
