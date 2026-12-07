'use client';

import React, { useState, useEffect } from 'react';
import type { SuperadminBackupsRecoveryHostInput } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/contracts/host-stubs';
import { Database, FileArchive, Clock, History, RotateCcw, Download, Server, Cloud, HardDrive, CheckCircle, AlertTriangle, ShieldCheck, Play, Save } from 'lucide-react';

import { SuperadminBackupsRecoveryDatabasePanel } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryDatabasePanel';
import { SuperadminBackupsRecoveryFilesPanel } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryFilesPanel';
import { SuperadminBackupsRecoveryScheduledPanel } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryScheduledPanel';
import { SuperadminBackupsRecoveryHistoryPanel } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryHistoryPanel';
import { SuperadminBackupsRecoveryRestorePanel } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryRestorePanel';

export function SuperadminBackupsRecoveryMain({ tab: tabQuery, onViewChange }: SuperadminBackupsRecoveryHostInput = {}) {
  const tabs = [
    { id: 'database', label: 'Database Backup', icon: Database, color: 'text-info' },
    { id: 'files', label: 'File Backup', icon: FileArchive, color: 'text-warning' },
    { id: 'scheduled', label: 'Scheduled Backup', icon: Clock, color: 'text-success' },
    { id: 'history', label: 'Backup History', icon: History, color: 'text-purple' },
    { id: 'restore', label: 'Restore System', icon: RotateCcw, color: 'text-danger' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'database';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);



  return (
    <div className="w-full h-full space-y-6">
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <HardDrive className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
            <Server className="w-8 h-8" /> System Backups & Recovery
          </h1>
          <p className="text-text-secondary font-medium max-w-xl">
            Manage your database snapshots, file system backups, and disaster recovery strategies.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 bg-bg-page px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-border">
              <Cloud className="w-4 h-4" /> Storage: 45.2 GB Used (85% Free)
            </div>
            <div className="inline-flex items-center gap-2 bg-success-bg text-text-primary px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-success">
              <ShieldCheck className="w-4 h-4" /> Last Backup: 2 hrs ago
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
              onClick={() => onViewChange ? onViewChange(tab.id) : setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold motion-safe:transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-primary-subtle text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:bg-bg-page hover:text-text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? 'bg-primary-subtle' : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-text-primary' : tab.color}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="w-full space-y-6">
          
          {/* DATABASE BACKUP */}
{activeTab === 'database' && <SuperadminBackupsRecoveryDatabasePanel/>}

          {/* FILE BACKUP */}
{activeTab === 'files' && <SuperadminBackupsRecoveryFilesPanel/>}

          {/* SCHEDULED BACKUP */}
{activeTab === 'scheduled' && <SuperadminBackupsRecoveryScheduledPanel/>}

          {/* BACKUP HISTORY */}
{activeTab === 'history' && <SuperadminBackupsRecoveryHistoryPanel/>}

          {/* RESTORE */}
{activeTab === 'restore' && <SuperadminBackupsRecoveryRestorePanel/>}

        </div>
      </div>
    </div>
  );
}
