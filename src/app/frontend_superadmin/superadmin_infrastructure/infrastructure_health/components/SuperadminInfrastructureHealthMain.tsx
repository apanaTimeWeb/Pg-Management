'use client';

import React, { useState, useEffect } from 'react';
import type { SuperadminInfrastructureHealthHostInput } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/contracts/host-stubs';
import { Activity, AlertTriangle, Bug, Settings, Server, CheckCircle2, Clock, Trash2, Power, Eye, CheckCircle, XCircle, Search, Filter } from 'lucide-react';

import { SuperadminInfrastructureHealthHealthPanel } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/components/SuperadminInfrastructureHealthHealthPanel';
import { SuperadminInfrastructureHealthLogsPanel } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/components/SuperadminInfrastructureHealthLogsPanel';
import { SuperadminInfrastructureHealthJobsPanel } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/components/SuperadminInfrastructureHealthJobsPanel';
import { SuperadminInfrastructureHealthMaintenancePanel } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/components/SuperadminInfrastructureHealthMaintenancePanel';

export function SuperadminInfrastructureHealthMain({ tab: tabQuery, onViewChange }: SuperadminInfrastructureHealthHostInput = {}) {
  const tabs = [
    { id: 'health', label: 'System Health', icon: Activity, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'logs', label: 'Error Logs', icon: Bug, color: 'text-danger', bg: 'bg-danger-bg' },
    { id: 'jobs', label: 'Background Jobs', icon: Clock, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'maintenance', label: 'Maintenance Mode', icon: Power, color: 'text-warning', bg: 'bg-warning-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'health';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);
  const [maintenanceEnabled, setMaintenanceEnabled] = useState(false);



  return (
    <div className="w-full h-full space-y-6">
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Server className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <Settings className="w-8 h-8" /> System Management
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Technical control area. Monitor system health, track error logs, manage background jobs, and toggle maintenance mode.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="inline-flex items-center gap-2 bg-success-bg text-text-primary px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-success">
                <CheckCircle2 className="w-4 h-4" /> All Systems Operational
              </div>
              <div className="inline-flex items-center gap-2 bg-danger-bg text-text-primary px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-danger">
                <Bug className="w-4 h-4" /> 12 New Errors Logged
              </div>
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
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? tab.bg : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-text-primary' : tab.color}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="w-full space-y-6">
          
          {/* SYSTEM HEALTH TAB */}
{activeTab === 'health' && <SuperadminInfrastructureHealthHealthPanel/>}

          {/* ERROR LOGS TAB */}
{activeTab === 'logs' && <SuperadminInfrastructureHealthLogsPanel/>}

          {/* BACKGROUND JOBS TAB */}
{activeTab === 'jobs' && <SuperadminInfrastructureHealthJobsPanel/>}

          {/* MAINTENANCE MODE TAB */}
{activeTab === 'maintenance' && <SuperadminInfrastructureHealthMaintenancePanel maintenanceEnabled={maintenanceEnabled} setMaintenanceEnabled={setMaintenanceEnabled}/>}

        </div>
      </div>
    </div>
  );
}
