'use client';

import { useConfirm } from '@/lib/hooks/useConfirm';
import { Database, Plus, Search, Filter, Download, Edit, Trash2, Eye, Power, PowerOff, Building2, LayoutGrid, Bed, Wifi, GraduationCap, FileText, FileBadge, Receipt, CreditCard, AlertTriangle, Wrench, CalendarOff, UserPlus, Utensils, IndianRupee, Bell } from 'lucide-react';
import { SuperadminMasterDataCatalogFormModal } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/components/SuperadminMasterDataCatalogFormModal';
import { SuperadminMasterDataCatalogDeleteModal } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/components/SuperadminMasterDataCatalogDeleteModal';

import {useSuperadminMasterDataCatalogState} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/hooks/useSuperadminMasterDataCatalogState';
import {SuperadminMasterDataCatalogCategories} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/constants/SuperadminMasterDataCatalogCategories';
import type { SuperadminMasterDataCatalogHostInput } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/contracts/host-stubs';
export function SuperadminMasterDataCatalogMain({ tab }: SuperadminMasterDataCatalogHostInput = {}){
 const {activeMaster,setActiveMaster,searchTerm,setSearchTerm,isFormOpen,setIsFormOpen,editRecord,setEditRecord,deleteRecord,setDeleteRecord,currentData,handleSave,handleDelete,toggleStatus}=useSuperadminMasterDataCatalogState(tab);
 const deletion = useConfirm();
 const masterList=SuperadminMasterDataCatalogCategories;
 const activeMasterDetails=masterList.find(m=>m.id===activeMaster);
 const ActiveIcon=activeMasterDetails?.icon||Database;
  return (
    <div className="w-full h-full space-y-6 pb-20">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Local catalog demonstration. Edits, additions, status changes and deletions affect this preview only; no server data changes.</p>
      <SuperadminMasterDataCatalogFormModal 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSave={handleSave} 
        editData={editRecord} 
        activeMasterLabel={activeMasterDetails?.label || ''} 
      />
      <SuperadminMasterDataCatalogDeleteModal 
        isOpen={deletion.isOpen} 
        onClose={deletion.handleCancel} 
        onConfirm={deletion.handleConfirm} 
        recordName={deleteRecord?.name || ''} 
      />

      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Database className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <Database className="w-8 h-8" /> Master Data Management
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Global configurable settings and dropdown values across the entire SmartPG platform.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border/50 rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {masterList.map((tab) => (
            <button
              key={tab.id}
              type="button" aria-pressed={activeMaster === tab.id}
              onClick={() => setActiveMaster(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold motion-safe:transition-all whitespace-nowrap ${
                activeMaster === tab.id 
                  ? 'bg-primary-subtle text-theme-primary shadow-sm' 
                  : 'text-secondary hover:bg-bg-page hover:text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeMaster === tab.id ? 'bg-primary-subtle' : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeMaster === tab.id ? 'text-theme-primary' : 'text-secondary'}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Data Table */}
        <div className="flex-1 w-full bg-card border border-border/50 rounded-3xl shadow-sm flex flex-col h-[700px] overflow-hidden relative">
          <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-bg-page/50 z-10">
            <div className="flex items-center gap-3">
               <div className="p-2 rounded-xl bg-primary-subtle text-theme-primary"><ActiveIcon className="w-6 h-6" /></div>
               <h2 className="text-xl font-black text-primary">{activeMasterDetails?.label}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder={`Search ${activeMasterDetails?.label}...`} 
                  className="pl-9 pr-4 py-2 w-48 bg-card border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-theme-primary font-medium" 
                />
              </div>
              <button onClick={() => { setEditRecord(null); setIsFormOpen(true); }} className="bg-theme-primary hover:bg-theme-primary-hover text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors text-sm shadow-sm">
                <Plus className="w-4 h-4" /> Add New
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-2">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead className="sticky top-0 bg-card shadow-sm">
                <tr>
                  <th className="py-3 px-6 text-xs font-bold text-secondary uppercase tracking-wider">Name</th>
                  <th className="py-3 px-6 text-xs font-bold text-secondary uppercase tracking-wider">Code</th>
                  <th className="py-3 px-6 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
                  <th className="py-3 px-6 text-xs font-bold text-secondary uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {currentData.map((row) => (
                  <tr key={row.id} className="hover:bg-bg-page/80 motion-safe:transition-colors group">
                    <td className="py-4 px-6 text-sm font-bold text-primary group-hover:text-theme-primary motion-safe:transition-colors">{row.name}</td>
                    <td className="py-4 px-6 text-sm font-mono text-secondary"><span className="bg-bg-page/50 rounded px-2">{row.code}</span></td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${row.status === 'Active' ? 'bg-success-bg text-success' : 'bg-danger-bg text-danger'}`}>
                        {row.status === 'Active' ? <Power className="w-3 h-3" /> : <PowerOff className="w-3 h-3" />}
                        {row.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => { setEditRecord(row); setIsFormOpen(true); }} className="p-1.5 text-theme-primary hover:bg-primary-subtle rounded-lg motion-safe:transition-colors tooltip" title="Edit Record" aria-label={`Edit ${row.name}`}><Edit className="w-4 h-4" /></button>
                        <button onClick={() => toggleStatus(row)} className={`p-1.5 ${row.status === 'Active' ? 'text-warning hover:bg-warning-bg' : 'text-success hover:bg-success-bg'} rounded-lg motion-safe:transition-colors tooltip`} title={row.status === 'Active' ? 'Deactivate' : 'Activate'} aria-label={`${row.status === 'Active' ? 'Deactivate' : 'Activate'} ${row.name}`}>
                           {row.status === 'Active' ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
                        </button>
                        <button type="button" aria-label={`Delete ${row.name}`} onClick={async () => { if (deletion.isOpen) return; setDeleteRecord(row); if (await deletion.confirm({title:'Delete Record?', message:`Delete ${row.name} from this local preview?`, confirmText:'Delete'})) handleDelete(activeMaster, row.id); else setDeleteRecord(null); }} className="p-1.5 text-danger hover:bg-danger-bg rounded-lg motion-safe:transition-colors tooltip" title="Delete Permanently"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {currentData.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-secondary font-medium">No records found. Click "Add New" to create one.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
