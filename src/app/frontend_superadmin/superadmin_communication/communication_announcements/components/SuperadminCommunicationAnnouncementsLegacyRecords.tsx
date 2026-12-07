'use client';

import React, { useState } from 'react';
import { Search, Filter, Plus, Download, Eye, Edit3, Trash2, MessageSquare, AlertCircle, RefreshCw, SlidersHorizontal, Settings } from 'lucide-react';

const MOCK_DATA = [
  { id: 'SA-001', name: 'Premium Plan (Annual)', type: 'B2B', status: 'Active', metric: '₹14,999/yr', date: '02 Oct 2026' },
  { id: 'SA-002', name: 'Standard Plan (Monthly)', type: 'B2B', status: 'Active', metric: '₹1,499/mo', date: '05 Oct 2026' },
  { id: 'SA-003', name: 'Beta Gateway Config', type: 'System', status: 'Pending', metric: '--', date: '12 Oct 2026' },
];

export default function SuperadminCommunicationAnnouncementsLegacyRecords() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Overview');

  const filteredData = MOCK_DATA.filter(item => {
    if (activeTab === 'Active' && item.status !== 'Active') return false;
    if (activeTab === 'Pending Configs' && item.status !== 'Pending') return false;
    if (searchTerm && !item.name.toLowerCase().includes(searchTerm.toLowerCase()) && !item.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const getStatusBadge = (status: string) => {
    if (status === 'Active') return 'bg-success-bg text-text-primary border-success';
    if (status === 'Pending') return 'bg-warning-bg text-text-primary border-warning';
    if (status === 'Error' || status === 'Failed') return 'bg-danger-bg text-text-primary border-danger';
    return 'bg-overlay text-text-secondary border-border';
  };

  return (
    <div className="p-6 md:p-8 space-y-8 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-xslow max-w-[1600px] mx-auto">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Archived generic demonstration records only. These samples are not records of this domain. Live actions and unsupported sample views are unavailable.</p>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-text-primary flex items-center gap-3">
            <div className="p-2 bg-primary-subtle rounded-lg text-text-primary">
              <MessageSquare className="w-7 h-7"/>
            </div>
            Communications Hub
          </h1>
          <p className="text-text-secondary text-sm mt-2 font-medium">Broadcast messages, platform updates, and email/SMS logs.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" disabled className="flex items-center gap-2 bg-card hover:bg-page border border-border text-text-primary px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <Settings className="w-4 h-4" /> Configure
          </button>
          <button type="button" disabled className="flex items-center gap-2 bg-overlay text-text-secondary border border-border px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <Plus className="w-4 h-4" /> Create New
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 border-b border-border overflow-x-auto hide-scrollbar">
        {['Overview', 'Active', 'Pending Configs', 'Logs'].map(tab => (
          <button
            key={tab}
            type="button"
            disabled={tab === 'Logs'}
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-bold motion-safe:transition-all whitespace-nowrap relative ${
              activeTab === tab 
              ? 'text-text-primary' 
              : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></span>
            )}
          </button>
        ))}
      </div>

      {/* Main Content Card */}
      <div className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input 
              type="text" 
              aria-label="Search demonstration records or IDs" placeholder="Search records or IDs..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-input border border-border rounded-xl text-sm font-medium focus:outline-none focus:border-border-focus focus:ring-1 focus:ring-primary text-text-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
            />
          </div>
          <div className="flex items-center gap-2">
            <button type="button" disabled className="flex items-center gap-2 px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-bold text-text-secondary hover:text-text-primary hover:bg-page motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <button type="button" disabled className="p-2.5 bg-input border border-border rounded-xl text-text-secondary hover:text-text-primary hover:bg-page motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Refresh" aria-label="Refresh"><RefreshCw className="w-4 h-4"  aria-hidden="true"/></button>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table aria-label="Archived demonstration records" className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-page text-[11px] font-black uppercase tracking-widest text-text-secondary">
                <th scope="col" className="p-5">Record Identifier</th>
                <th scope="col" className="p-5">Classification</th>
                <th scope="col" className="p-5">Primary Metric</th>
                <th scope="col" className="p-5">Timestamp</th>
                <th scope="col" className="p-5">System Status</th>
                <th scope="col" className="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-page motion-safe:transition-colors group">
                  <td className="p-5">
                    <p className="text-sm font-bold text-text-primary">{item.name}</p>
                    <p className="text-[11px] text-text-secondary mt-1 font-mono bg-page inline-block px-1.5 py-0.5 rounded border border-border">{item.id}</p>
                  </td>
                  <td className="p-5 text-sm font-semibold text-text-secondary">
                    {item.type}
                  </td>
                  <td className="p-5 text-sm font-bold text-text-primary">
                    {item.metric}
                  </td>
                  <td className="p-5 text-sm font-medium text-text-secondary">{item.date}</td>
                  <td className="p-5">
                    <span className={`px-3 py-1 border rounded-lg text-[11px] font-black uppercase tracking-wide ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-2 motion-safe:transition-opacity">
                      <button type="button" disabled className="p-2 text-info hover:text-text-primary bg-info-bg hover:bg-info-bg rounded-lg border border-info motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="View Details" aria-label="View Details"><Eye className="w-4 h-4"  aria-hidden="true"/></button>
                      <button type="button" disabled className="p-2 text-purple hover:text-text-primary bg-purple-bg hover:bg-purple-bg rounded-lg border border-purple motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Edit Configuration" aria-label="Edit Configuration"><Edit3 className="w-4 h-4"  aria-hidden="true"/></button>
                      <button type="button" disabled className="p-2 text-danger hover:text-text-primary bg-danger-bg hover:bg-danger-bg rounded-lg border border-danger motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Delete" aria-label="Delete"><Trash2 className="w-4 h-4"  aria-hidden="true"/></button>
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
