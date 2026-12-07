'use client';

import React, { useState, useEffect } from 'react';
import type { SuperadminAuditLogsHostInput } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/contracts/host-stubs';
import { ShieldCheck, History, LogIn, Monitor, ShieldAlert, AlertTriangle, CheckCircle } from 'lucide-react';

import { SuperadminAuditLogsEventsPanel } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditLogsEventsPanel';
import { SuperadminAuditLogsLoginActivityPanel } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditLogsLoginActivityPanel';
import { SuperadminAuditLogsActiveSessionsPanel } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditLogsActiveSessionsPanel';
import { SuperadminAuditLogsSecurityAlertsPanel } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditLogsSecurityAlertsPanel';

/** Coordinates existing audit preview tabs and preserves the search draft between views. */
export function SuperadminAuditLogsMain({ tab: tabQuery, onViewChange }: SuperadminAuditLogsHostInput = {}) {
  const tabs = [
    { id: 'auditLogs', label: 'Audit Logs', icon: History, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'loginActivity', label: 'Login Activity', icon: LogIn, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'activeSessions', label: 'Active Sessions', icon: Monitor, color: 'text-text-primary', bg: 'bg-primary-subtle' },
    { id: 'securityAlerts', label: 'Security Alerts', icon: ShieldAlert, color: 'text-danger', bg: 'bg-danger-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'auditLogs';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;
  const [search, setSearch] = useState('');


  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);



  return (
    <div className="w-full min-w-0 h-full space-y-6">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration workspace. Sample values are not live records. Disabled actions require a verified service or completed workflow.</p>
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-4 sm:p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <ShieldCheck className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
            <ShieldCheck className="w-8 h-8" /> Audit & Security
          </h1>
          <p className="text-text-secondary font-medium max-w-xl">
            Track user activities, monitor active sessions, and review critical security alerts across the system.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 bg-success-bg text-text-primary px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-success">
              <CheckCircle className="w-4 h-4" /> Sample: System Secure
            </div>
            <div className="inline-flex items-center gap-2 bg-danger-bg text-text-primary px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-danger">
              <AlertTriangle className="w-4 h-4" /> Sample: 3 Security Alerts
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
          
          {activeTab === 'auditLogs' && <SuperadminAuditLogsEventsPanel search={search} onSearchChange={setSearch}/>} 

          {activeTab === 'loginActivity' && <SuperadminAuditLogsLoginActivityPanel/>} 

          {activeTab === 'activeSessions' && <SuperadminAuditLogsActiveSessionsPanel/>} 

          {activeTab === 'securityAlerts' && <SuperadminAuditLogsSecurityAlertsPanel/>} 

        </div>
      </div>
    </div>
  );
}
