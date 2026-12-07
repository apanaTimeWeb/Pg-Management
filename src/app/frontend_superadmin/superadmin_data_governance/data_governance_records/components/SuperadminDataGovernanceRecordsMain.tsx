// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Database, UploadCloud, DownloadCloud, CopyX, FileSpreadsheet, FileText, CheckCircle, AlertTriangle, Eye, Merge, XCircle, Search, Users, Building2, Receipt, Activity, Save } from 'lucide-react';

import { SuperadminDataGovernanceRecordsImportPanel } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsImportPanel';
import { SuperadminDataGovernanceRecordsExportPanel } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsExportPanel';

import {SuperadminDataGovernanceRecordsViews} from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/constants/SuperadminDataGovernanceRecordsViews';
import type { SuperadminDataGovernanceRecordsNavigation } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/contracts/SuperadminDataGovernanceRecordsNavigation';
export function SuperadminDataGovernanceRecordsMain({ navigation }: { navigation: SuperadminDataGovernanceRecordsNavigation }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabQuery = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(SuperadminDataGovernanceRecordsViews.find(v=>v.id===tabQuery)?.id??'import');

  useEffect(() => {
    setActiveTab(SuperadminDataGovernanceRecordsViews.find(v=>v.id===tabQuery)?.id??'import');
  }, [tabQuery]);


  const tabs = SuperadminDataGovernanceRecordsViews;

  return (
    <div className="w-full h-full space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-theme-primary to-theme-primary-hover text-white rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700">
          <Database className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
            <Database className="w-8 h-8" /> Data Management Center
          </h1>
          <p className="text-white/80 font-medium max-w-xl">
            Import bulk records, export reports for auditing, and automatically resolve duplicate entries across the platform.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-white/20">
              <Building2 className="w-4 h-4" /> 1,240 PGs
            </div>
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-white/20">
              <Users className="w-4 h-4" /> 45,100 Users
            </div>
            <div className="inline-flex items-center gap-2 bg-warning-bg text-warning-fg px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-warning/30">
              <AlertTriangle className="w-4 h-4" /> 12 Potential Duplicates Detected
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border/50 rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => tab.id === 'duplicates' ? router.push(navigation.duplicatesHref) : setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-primary-subtle text-theme-primary shadow-sm' 
                  : 'text-secondary hover:bg-bg-page hover:text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? tab.bg : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-theme-primary' : tab.color}`} />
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
{activeTab === 'duplicates' && <Link href={navigation.duplicatesHref} className="block p-4 underline">Open Duplicate Management</Link>}

        </div>
      </div>
    </div>
  );
}
