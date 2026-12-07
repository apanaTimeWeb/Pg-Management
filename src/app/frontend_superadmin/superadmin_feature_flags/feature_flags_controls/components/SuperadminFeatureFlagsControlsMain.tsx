'use client';

import React, { useState, useEffect } from 'react';
import type { SuperadminFeatureFlagsControlsHostInput } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/contracts/host-stubs';
import { ToggleLeft, Zap, MessageSquare, CreditCard, Bot, Server, ShieldCheck, DownloadCloud, RotateCw, GitBranch, ArrowUpCircle } from 'lucide-react';

export function SuperadminFeatureFlagsControlsMain({ tab: tabQuery, onViewChange }: SuperadminFeatureFlagsControlsHostInput = {}) {
  const tabs = [
    { id: 'flags', label: 'Feature Flags', icon: ToggleLeft, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'system', label: 'System Version', icon: Server, color: 'text-success', bg: 'bg-success-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'flags';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);



  // Feature Flags State
  const [flags, setFlags] = useState({
    advReports: true,
    whatsapp: false,
    onlinePayment: true,
    aiFeatures: false
  });

  const toggleFlag = (key: keyof typeof flags) => {
    setFlags(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full h-full space-y-6">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration workspace. Sample values are not live records. Disabled actions require a verified service or completed workflow.</p>
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <ToggleLeft className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
            <ToggleLeft className="w-8 h-8" /> System Configuration
          </h1>
          <p className="text-text-secondary font-medium max-w-xl">
            Preview global feature availability and example version information.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 bg-success-bg text-text-primary px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-success">
              <ShieldCheck className="w-4 h-4" /> Sample version: v14.6
            </div>
            <div className="inline-flex items-center gap-2 bg-bg-page px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-border">
              <Zap className="w-4 h-4" /> {Object.values(flags).filter(Boolean).length} preview flags enabled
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
          
          {/* FEATURE FLAGS TAB */}
          {activeTab === 'flags' && (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <ToggleLeft className="w-6 h-6 text-info" /> Global Feature Flags
              </h2>
              
              <div className="space-y-4 relative z-10">
                <p className="text-text-secondary font-medium mb-6">Change local preview switches only. No feature entitlement or platform configuration is changed.</p>
                
                {/* Advanced Reports */}
                <div className="flex items-center justify-between p-5 bg-bg-page border border-border rounded-2xl hover:border-info motion-safe:transition-colors group">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-info-bg text-info rounded-xl shrink-0"><Zap className="w-6 h-6" /></div>
                    <div>
                      <h3 className="font-bold text-text-primary group-hover:text-info motion-safe:transition-colors">Advanced Reports</h3>
                      <p className="text-xs text-text-secondary font-medium mt-1">Unlock detailed analytics and multi-PG financial reports.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" aria-label="Advanced reports (preview)" className="sr-only peer" role="switch" checked={flags.advReports} onChange={() => toggleFlag('advReports')} />
                    <div className="w-14 h-7 bg-bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-border-focus rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-6 after:w-6 motion-safe:after:transition-transform peer-checked:bg-success"></div>
                  </label>
                </div>

                {/* WhatsApp Integration */}
                <div className="flex items-center justify-between p-5 bg-bg-page border border-border rounded-2xl hover:border-success motion-safe:transition-colors group">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-success-bg text-success rounded-xl shrink-0"><MessageSquare className="w-6 h-6" /></div>
                    <div>
                      <h3 className="font-bold text-text-primary group-hover:text-success motion-safe:transition-colors">WhatsApp Notifications</h3>
                      <p className="text-xs text-text-secondary font-medium mt-1">Send invoice alerts and rent reminders directly to students via WhatsApp.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" aria-label="WhatsApp (preview)" className="sr-only peer" role="switch" checked={flags.whatsapp} onChange={() => toggleFlag('whatsapp')} />
                    <div className="w-14 h-7 bg-bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-border-focus rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-6 after:w-6 motion-safe:after:transition-transform peer-checked:bg-success"></div>
                  </label>
                </div>

                {/* Online Payment */}
                <div className="flex items-center justify-between p-5 bg-bg-page border border-border rounded-2xl hover:border-warning motion-safe:transition-colors group">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-warning-bg text-warning rounded-xl shrink-0"><CreditCard className="w-6 h-6" /></div>
                    <div>
                      <h3 className="font-bold text-text-primary group-hover:text-warning motion-safe:transition-colors">Online Payments Gateway</h3>
                      <p className="text-xs text-text-secondary font-medium mt-1">Allow students to pay rent via UPI and Credit Cards in the app.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" aria-label="Online payment (preview)" className="sr-only peer" role="switch" checked={flags.onlinePayment} onChange={() => toggleFlag('onlinePayment')} />
                    <div className="w-14 h-7 bg-bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-border-focus rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-6 after:w-6 motion-safe:after:transition-transform peer-checked:bg-success"></div>
                  </label>
                </div>

                {/* AI Features */}
                <div className="flex items-center justify-between p-5 bg-bg-page border border-border rounded-2xl hover:border-purple motion-safe:transition-colors group">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-purple-bg text-purple rounded-xl shrink-0"><Bot className="w-6 h-6" /></div>
                    <div>
                      <h3 className="font-bold text-text-primary group-hover:text-purple motion-safe:transition-colors">AI Smart Insights</h3>
                      <p className="text-xs text-text-secondary font-medium mt-1">Illustrates AI-driven predictive insights for PG growth and bed occupancy.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" aria-label="AI features (preview)" className="sr-only peer" role="switch" checked={flags.aiFeatures} onChange={() => toggleFlag('aiFeatures')} />
                    <div className="w-14 h-7 bg-bg-card border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-border-focus rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-border after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-6 after:w-6 motion-safe:after:transition-transform peer-checked:bg-success"></div>
                  </label>
                </div>

              </div>
            </div>
          )}

          {/* SYSTEM VERSION TAB */}
          {activeTab === 'system' && (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2"><Server className="w-6 h-6 text-success" /> System & Versioning</div>
                <button disabled type="button" title="Unavailable: verified service or workflow required" className="flex items-center gap-2 px-4 py-2 bg-primary-subtle text-text-primary border border-border text-sm font-bold rounded-xl shadow-md hover:bg-overlay motion-safe:transition-colors">
                  <RotateCw className="w-4 h-4" /> Check for Updates
                </button>
              </h2>
              
              <div className="space-y-8 relative z-10">
                {/* Sample Version Card */}
                <div className="p-6 bg-success-bg border border-success rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 bg-success-bg text-text-primary border border-success rounded-xl flex items-center justify-center shrink-0">
                      <GitBranch className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-success uppercase tracking-wider mb-1">Current Version</p>
                      <h3 className="text-2xl font-black text-success">v14.6.0 (Stable)</h3>
                      <p className="text-sm font-medium text-text-secondary mt-0.5">Sample update date: 1 Oct 2026, 03:00 AM</p>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-success-bg text-text-primary border border-success font-bold rounded-lg text-sm self-start sm:self-center shadow-sm">
                    Sample status: up to date
                  </div>
                </div>

                {/* Available Update */}
                <div className="p-6 bg-bg-page border border-border hover:border-border-focus motion-safe:transition-colors rounded-2xl">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <ArrowUpCircle className="w-6 h-6 text-text-primary" />
                      <h3 className="font-bold text-text-primary text-lg">Example update: v14.7.0 (Beta)</h3>
                    </div>
                    <span className="text-xs font-bold bg-primary-subtle text-text-primary px-3 py-1 rounded-full">Optional</span>
                  </div>
                  <p className="text-sm text-text-secondary font-medium mb-4">This update includes the new AI Insights engine and minor UI improvements for the Student Dashboard.</p>
                  <div className="flex items-center gap-4">
                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-bg-page border border-border hover:border-border-focus hover:text-text-primary text-text-primary px-5 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all text-sm">
                      <DownloadCloud className="w-4 h-4" /> Download & Install
                    </button>
                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="text-text-primary font-bold text-sm hover:underline">Read Changelog</button>
                  </div>
                </div>

                {/* Release Notes */}
                <div className="pt-4 border-t border-border">
                  <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">Release Notes (v14.6)</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-text-primary text-sm">Security Patch</p>
                        <p className="text-xs text-text-secondary font-medium">Upgraded JWT token expiration handling.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-text-primary text-sm">Performance Boost</p>
                        <p className="text-xs text-text-secondary font-medium">Database query optimization for Dashboard KPI cards.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
