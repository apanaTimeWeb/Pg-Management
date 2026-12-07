'use client';

import React, { useState, useEffect } from 'react';
import { Database, UploadCloud, DownloadCloud, CopyX, FileSpreadsheet, FileText, CheckCircle, AlertTriangle, Eye, Merge, XCircle, Search, Users, Building2, Receipt, Activity, Save } from 'lucide-react';

import { SuperadminDataGovernanceRecordsImportPanel } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsImportPanel';
import { SuperadminDataGovernanceRecordsExportPanel } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsExportPanel';

import {SuperadminDataGovernanceRecordsViews} from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/constants/superadmin_data_governance_records_views.constants';
import type { SuperadminDataGovernanceRecordsHostInput } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/contracts/host-stubs';
export function SuperadminDataGovernanceRecordsMain({ navigation, tab: tabQuery, onNavigate, onViewChange }: SuperadminDataGovernanceRecordsHostInput) {
  const resolvedTab = SuperadminDataGovernanceRecordsViews.find(v=>v.id===tabQuery)?.id??'import';
  const [localActiveTab, setActiveTab] = useState<(typeof SuperadminDataGovernanceRecordsViews)[number]['id']>(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(SuperadminDataGovernanceRecordsViews.find(v=>v.id===tabQuery)?.id??'import');
  }, [tabQuery]);


  const tabs = SuperadminDataGovernanceRecordsViews;

  return (
    <div className="w-full h-full space-y-6">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Local demonstration only. Counts are source samples; imports, exports and duplicate mutations require verified server services.</p>
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Database className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
            <Database className="w-8 h-8" /> Data Management Center
          </h1>
          <p className="text-text-secondary font-medium max-w-xl">
            Preview bulk import, export and duplicate review workflows.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 bg-page px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-border">
              <Building2 className="w-4 h-4" /> Sample: 1,240 PGs
            </div>
            <div className="inline-flex items-center gap-2 bg-page px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-border">
              <Users className="w-4 h-4" /> Sample: 45,100 Users
            </div>
            <div className="inline-flex items-center gap-2 bg-warning-bg text-text-primary px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-warning">
              <AlertTriangle className="w-4 h-4" /> Sample: 12 potential duplicates
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button" aria-pressed={activeTab === tab.id}
              onClick={() => tab.id === 'duplicates' ? onNavigate(navigation.duplicatesHref) : onViewChange ? onViewChange(tab.id) : setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold motion-safe:transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-primary-subtle text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:bg-page hover:text-text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? tab.bg : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-text-primary' : tab.color}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="w-full space-y-6">
          
          {/* IMPORT DATA TAB */}
{activeTab === 'import' && <SuperadminDataGovernanceRecordsImportPanel/>}

          {/* EXPORT DATA TAB */}
{activeTab === 'export' && <SuperadminDataGovernanceRecordsExportPanel/>}

          {/* DUPLICATE MANAGEMENT TAB */}
{activeTab === 'duplicates' && <a href={navigation.duplicatesHref} className="block p-4 underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" onClick={event => { if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onNavigate(navigation.duplicatesHref); }}>Open Duplicate Management</a>}

        </div>
      </div>
    </div>
  );
}
