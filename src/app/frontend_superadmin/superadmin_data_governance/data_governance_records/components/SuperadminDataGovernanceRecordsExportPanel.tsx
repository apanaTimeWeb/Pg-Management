// Source-preserved local view; live service contract is not verified.
'use client';
import { DownloadCloud, FileText, Users, Building2, Receipt, Activity } from 'lucide-react';
export function SuperadminDataGovernanceRecordsExportPanel(){
 return (
  <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
      <DownloadCloud className="w-6 h-6 text-success" /> Export Data
    </h2>
    
    <div className="flex flex-col gap-6 relative z-10">
      {[
        { title: 'PG Data', desc: 'Export all properties, rooms, beds, and amenities.', icon: Building2, color: 'text-info', bg: 'bg-info-bg' },
        { title: 'User Data', desc: 'Export all students, owners, and staff members.', icon: Users, color: 'text-success', bg: 'bg-success-bg' },
        { title: 'Transactions', desc: 'Export all financial invoices and payment logs.', icon: Receipt, color: 'text-warning', bg: 'bg-warning-bg' },
        { title: 'System Reports', desc: 'Export occupancy stats, growth charts and analytics.', icon: FileText, color: 'text-theme-primary', bg: 'bg-primary-subtle' },
        { title: 'Audit Logs', desc: 'Export system-wide activity and security logs.', icon: Activity, color: 'text-purple', bg: 'bg-purple-bg' },
      ].map((item, i) => (
        <div key={i} className="flex flex-col p-5 bg-bg-page rounded-2xl border border-border/50 hover:border-success/30 hover:shadow-md transition-all group">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-xl ${item.bg} group-hover:scale-110 transition-transform`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <select className="px-3 py-1.5 bg-bg-card border border-border/50 rounded-lg text-xs font-bold text-primary focus:ring-2 focus:ring-success cursor-pointer">
              <option>CSV Format</option>
              <option>Excel (.xlsx)</option>
              <option>JSON Format</option>
            </select>
          </div>
          <h3 className="font-bold text-primary text-lg mb-1">{item.title}</h3>
          <p className="text-sm text-secondary font-medium mb-4 flex-1">{item.desc}</p>
          <button disabled title="Unavailable: verified service required" className="w-full bg-card border border-border hover:bg-success hover:text-white hover:border-success text-primary px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
            <DownloadCloud className="w-4 h-4" /> Export {item.title}
          </button>
        </div>
      ))}
    </div>
  </div>
 );
}
