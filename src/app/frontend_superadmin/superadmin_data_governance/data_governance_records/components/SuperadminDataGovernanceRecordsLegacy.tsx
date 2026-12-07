'use client';

import React, { useState } from 'react';
import { Search, Filter, Plus, Download, Eye, Settings, Trash2, Database, AlertCircle, RefreshCw, SlidersHorizontal, Activity, ShieldAlert } from 'lucide-react';

const MOCK_DATA = [
  { id: 'SYS-001', name: 'Database Snapshot', type: 'Critical', status: 'Healthy', metric: '4.2 GB', date: '02 Oct 2026' },
  { id: 'SYS-002', name: 'Payment Gateway V2', type: 'Core System', status: 'Active', metric: 'v2.4.1', date: '05 Oct 2026' },
  { id: 'SYS-003', name: 'Legacy Data Archive', type: 'Background Job', status: 'Warning', metric: '68%', date: '12 Oct 2026' },
];

export default function SuperAdminDataGovernancePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Overview');

  const filteredData = MOCK_DATA.filter(item => {
    if (searchTerm && !item.name.toLowerCase().includes(searchTerm.toLowerCase()) && !item.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const getStatusBadge = (status: string) => {
    if (status === 'Healthy' || status === 'Active') return 'bg-success-bg text-success border-success';
    if (status === 'Warning') return 'bg-warning-bg text-warning border-warning';
    if (status === 'Critical' || status === 'Failed') return 'bg-danger-bg text-danger border-danger';
    return 'bg-overlay text-text-secondary border-border';
  };

  return (
    <div className="p-6 md:p-8 space-y-8 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-xslow max-w-[1600px] mx-auto">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Archived generic demonstration records only. These samples are not data-governance records; unsupported views and actions are unavailable.</p>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-text-primary flex items-center gap-3">
            <div className="p-2 bg-overlay rounded-lg text-text-primary">
              <Database className="w-7 h-7"/>
            </div>
            Data Governance
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-2 font-medium">Manage data retention policies, archiving, and privacy compliance.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button disabled type="button" title="Unavailable: verified service or workflow required" className="flex items-center gap-2 bg-card hover:bg-page border border-border text-text-primary px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <Activity className="w-4 h-4" /> Run Diagnostics
          </button>
          <button disabled type="button" title="Unavailable: verified service or workflow required" className="flex items-center gap-2 bg-overlay hover:bg-page text-text-primary px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm motion-safe:transition-all transform motion-safe:hover:scale-105 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <ShieldAlert className="w-4 h-4 text-danger" /> Admin Action
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 border-b border-border overflow-x-auto hide-scrollbar">
        {['Overview', 'System Logs', 'Configurations', 'Alerts'].map(tab => (
          <button
            key={tab}
            type="button"
            disabled={tab !== 'Overview'}
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-bold motion-safe:transition-all whitespace-nowrap relative ${
              activeTab === tab 
              ? 'text-text-primary' 
              : 'text-text-secondary hover:text-primary'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-border-focus rounded-t-full"></span>
            )}
          </button>
        ))}
      </div>

      {/* Main Content Card */}
      <div className="bg-card border border-border rounded-2xl shadow-xl shadow-black/5 overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input 
              aria-label="Search archived sample records" type="text" 
              placeholder="Search components or logs..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-input border border-border rounded-xl text-sm font-medium focus:outline-none focus:border-border-focus focus:ring-1 focus:ring-primary text-text-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
            />
          </div>
          <div className="flex items-center gap-2">
            <button disabled type="button" title="Unavailable: verified service or workflow required" className="flex items-center gap-2 px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-bold text-text-secondary hover:text-text-primary hover:bg-page motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <button disabled type="button" className="p-2.5 bg-input border border-border rounded-xl text-text-secondary hover:text-text-primary hover:bg-page motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Refresh" aria-label="Refresh"><RefreshCw className="w-4 h-4"  aria-hidden="true"/></button>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-page text-[11px] font-black uppercase tracking-widest text-text-secondary">
                <th scope="col" className="p-5">System Component</th>
                <th scope="col" className="p-5">Type / Category</th>
                <th scope="col" className="p-5">Primary Metric</th>
                <th scope="col" className="p-5">Last Updated</th>
                <th scope="col" className="p-5">Health Status</th>
                <th scope="col" className="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-page motion-safe:transition-colors group">
                  <td className="p-5">
                    <p className="text-sm font-bold text-text-primary">{item.name}</p>
                    <p className="text-[11px] text-text-secondary mt-1 font-mono bg-page inline-block px-1.5 py-0.5 rounded border border-border">{item.id}</p>
                  </td>
                  <td className="p-5 text-sm font-semibold text-text-secondary">
                    {item.type}
                  </td>
                  <td className="p-5 text-sm font-bold text-text-primary font-mono">
                    {item.metric}
                  </td>
                  <td className="p-5 text-sm font-medium text-text-secondary">{item.date}</td>
                  <td className="p-5">
                    <span className={`px-3 py-1 border rounded-lg text-[11px] font-black uppercase tracking-wide ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-2 motion-safe:transition-opacity opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
                      <button disabled type="button" className="p-2 text-info hover:text-text-primary bg-info-bg hover:bg-overlay rounded-lg border border-info motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="View Logs" aria-label="View Logs"><Eye className="w-4 h-4"  aria-hidden="true"/></button>
                      <button disabled type="button" className="p-2 text-text-secondary hover:text-text-primary bg-page hover:bg-overlay rounded-lg border border-border motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Configure" aria-label="Configure"><Settings className="w-4 h-4"  aria-hidden="true"/></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr><td colSpan={6} className="p-12 text-center">
                  <div className="flex justify-center mb-3"><AlertCircle className="w-10 h-10 text-text-secondary opacity-50"/></div>
                  <p className="text-lg font-bold text-text-primary">No records found</p>
                  <p className="text-sm text-text-secondary mt-1">Try adjusting your search or filters.</p>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
