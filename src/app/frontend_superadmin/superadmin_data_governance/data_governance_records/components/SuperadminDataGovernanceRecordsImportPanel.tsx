// Source-preserved local view; live service contract is not verified.
'use client';
import { useId } from 'react';
import { UploadCloud, DownloadCloud, FileSpreadsheet, AlertTriangle, Users, Building2 } from 'lucide-react';
export function SuperadminDataGovernanceRecordsImportPanel(){
 const groupId=useId();
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
      <UploadCloud className="w-6 h-6 text-info" /> Import Data
    </h2>
    
    <div className="space-y-8 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex items-start justify-between p-4 bg-page rounded-2xl border border-border hover:border-border-focus cursor-pointer motion-safe:transition-colors group">
          <div className="flex items-start gap-4">
            <input type="radio" name={groupId} defaultChecked className="mt-1 w-5 h-5 rounded-full border-border text-text-primary focus:ring-primary bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
            <div>
              <p className="font-bold text-text-primary group-hover:text-text-primary motion-safe:transition-colors flex items-center gap-2"><Building2 className="w-4 h-4 text-info" /> PG Import</p>
              <p className="text-xs text-text-secondary font-medium mt-1">Bulk create PG properties and assignments.</p>
            </div>
          </div>
        </label>
        
        <label className="flex items-start justify-between p-4 bg-page rounded-2xl border border-border hover:border-border-focus cursor-pointer motion-safe:transition-colors group">
          <div className="flex items-start gap-4">
            <input type="radio" name={groupId} className="mt-1 w-5 h-5 rounded-full border-border text-text-primary focus:ring-primary bg-card focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
            <div>
              <p className="font-bold text-text-primary group-hover:text-text-primary motion-safe:transition-colors flex items-center gap-2"><Users className="w-4 h-4 text-success" /> Users Import</p>
              <p className="text-xs text-text-secondary font-medium mt-1">Bulk onboard Owners, Managers, Cooks, and Students.</p>
            </div>
          </div>
        </label>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Upload File (CSV or Excel)</h3>
          <button type="button" disabled title="Unavailable: verified service required" className="text-xs font-bold text-text-primary hover:underline flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><DownloadCloud className="w-3 h-3" /> Download Template</button>
        </div>
        <div className="border-2 border-dashed border-border rounded-2xl p-10 text-center">
           <FileSpreadsheet className="w-12 h-12 text-text-secondary group-hover:text-info mx-auto mb-3 motion-safe:transition-colors" />
           <p className="font-bold text-text-primary group-hover:text-info motion-safe:transition-colors">File selection and upload unavailable</p>
           <p className="text-sm text-text-secondary mt-1">Source preview: CSV or XLSX, example limit 50 MB. No file is read or transferred.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 p-4 bg-warning-bg border border-warning rounded-2xl">
        <AlertTriangle className="w-6 h-6 text-warning shrink-0" />
        <div>
          <h3 className="font-bold text-warning text-sm">Data Migration Warning</h3>
          <p className="text-xs text-text-secondary font-medium mt-0.5">Verified templates, column mappings, tenant authorization and validation are required before import can be enabled.</p>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-border mt-8">
        <button type="button" disabled title="Unavailable: verified service required" className="bg-primary-subtle text-text-primary border border-border hover:bg-overlay px-6 py-3 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <UploadCloud className="w-5 h-5" /> Start Import Process
        </button>
      </div>
    </div>
  </div>
 );
}
