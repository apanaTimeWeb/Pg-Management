'use client';

import { Database, Plus, Search, Filter, Download, Edit, Trash2, Eye, Power, PowerOff, Building2, LayoutGrid, Bed, Wifi, GraduationCap, FileText, FileBadge, Receipt, CreditCard, AlertTriangle, Wrench, CalendarOff, UserPlus, Utensils, IndianRupee, Bell } from 'lucide-react';
import { SuperadminMasterDataCatalogFormModal } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/components/SuperadminMasterDataCatalogFormModal';
import { SuperadminMasterDataCatalogDeleteModal } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/components/SuperadminMasterDataCatalogDeleteModal';

import {useSuperadminMasterDataCatalogState} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/hooks/useSuperadminMasterDataCatalogState';
import {SuperadminMasterDataCatalogCategories} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/constants/superadmin_master_data_catalog_categories.constants';
import type { SuperadminMasterDataCatalogHostInput } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/contracts/host-stubs';
export function SuperadminMasterDataCatalogMain({ tab }: SuperadminMasterDataCatalogHostInput = {}){
 const {activeMaster,setActiveMaster,searchTerm,setSearchTerm,isFormOpen,setIsFormOpen,editRecord,setEditRecord,deleteRecord,setDeleteRecord,isDeleteOpen,setIsDeleteOpen,currentData,handleSave,handleDelete,toggleStatus}=useSuperadminMasterDataCatalogState(tab);
 const cancelDeletion = () => { setIsDeleteOpen(false); setDeleteRecord(null); };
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
        isOpen={isDeleteOpen && deleteRecord !== null} 
        onClose={cancelDeletion} 
        onConfirm={() => { if (isDeleteOpen && deleteRecord) handleDelete(activeMaster, deleteRecord.id); }} 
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
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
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
        <div className="bg-card border border-border rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {masterList.map((tab) => (
            <button
              key={tab.id}
              type="button" aria-pressed={activeMaster === tab.id}
              onClick={() => setActiveMaster(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold motion-safe:transition-all whitespace-nowrap ${
                activeMaster === tab.id 
                  ? 'bg-primary-subtle text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:bg-page hover:text-text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeMaster === tab.id ? 'bg-primary-subtle' : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeMaster === tab.id ? 'text-text-primary' : 'text-text-secondary'}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Data Table */}
        <div className="flex-1 w-full min-w-0 bg-card border border-border rounded-3xl shadow-sm flex flex-col max-h-[700px] overflow-hidden relative">
          <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page z-10">
            <div className="flex items-center gap-3">
               <div className="p-2 rounded-xl bg-primary-subtle text-text-primary"><ActiveIcon className="w-6 h-6" /></div>
               <h2 className="text-xl font-black text-text-primary">{activeMasterDetails?.label}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  aria-label={`Search ${activeMasterDetails?.label ?? "catalog"}`} placeholder={`Search ${activeMasterDetails?.label}...`} 
                  className="pl-9 pr-4 py-2 w-48 bg-card border border-border rounded-xl text-sm focus:ring-2 focus:ring-border-focus font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" 
                />
              </div>
              <button type="button" onClick={() => { setEditRecord(null); setIsFormOpen(true); }} className="bg-primary-subtle hover:bg-overlay text-text-primary px-4 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors text-sm shadow-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                <Plus className="w-4 h-4" /> Add New
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-2">
            <table aria-label="Master Data Management" className="w-full text-left border-collapse whitespace-nowrap">
              <thead className="sticky top-0 bg-card shadow-sm">
                <tr>
                  <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider">Name</th>
                  <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider">Code</th>
                  <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                  <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {currentData.map((row) => (
                  <tr key={row.id} className="hover:bg-page motion-safe:transition-colors group">
                    <td className="py-4 px-6 text-sm font-bold text-text-primary group-hover:text-text-primary motion-safe:transition-colors">{row.name}</td>
                    <td className="py-4 px-6 text-sm font-mono text-text-secondary"><span className="bg-page rounded px-2">{row.code}</span></td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${row.status === 'Active' ? 'bg-success-bg text-success' : 'bg-danger-bg text-danger'}`}>
                        {row.status === 'Active' ? <Power className="w-3 h-3" /> : <PowerOff className="w-3 h-3" />}
                        {row.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button type="button" onClick={() => { setEditRecord(row); setIsFormOpen(true); }} className="p-1.5 text-text-primary hover:bg-primary-subtle rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Edit Record" aria-label={`Edit ${row.name}`}><Edit className="w-4 h-4" /></button>
                        <button type="button" onClick={() => toggleStatus(row)} className={`min-h-[44px] min-w-[44px] p-1.5 focus-visible:ring-2 focus-visible:ring-border-focus ${row.status === 'Active' ? 'text-warning hover:bg-warning-bg' : 'text-success hover:bg-success-bg'} rounded-lg motion-safe:transition-colors tooltip`} title={row.status === 'Active' ? 'Deactivate' : 'Activate'} aria-label={`${row.status === 'Active' ? 'Deactivate' : 'Activate'} ${row.name}`}>
                           {row.status === 'Active' ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
                        </button>
                        <button type="button" aria-label={`Delete ${row.name}`} onClick={() => { if (isDeleteOpen) return; setDeleteRecord(row); setIsDeleteOpen(true); }} className="p-1.5 text-danger hover:bg-danger-bg rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Delete Permanently"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {currentData.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-text-secondary font-medium">No records found. Click "Add New" to create one.</td>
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
