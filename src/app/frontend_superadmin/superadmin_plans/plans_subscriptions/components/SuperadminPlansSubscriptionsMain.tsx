'use client';
import { SuperadminPlansSubscriptionsPricingPlansPanel } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsPricingPlansPanel';
import { SuperadminPlansSubscriptionsActiveSubscriptionsPanel } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsActiveSubscriptionsPanel';

import React, { useState, useEffect } from 'react';
import { SuperadminPlansSubscriptionsCreatePreview } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsCreatePreview';
import type { SuperadminPlansSubscriptionsHostInput } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/contracts/host-stubs';
import { Package, Shield, Users, Activity } from 'lucide-react';

import { SuperadminPlansSubscriptionsRenewalPreview } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsRenewalPreview';

export function SuperadminPlansSubscriptionsMain({ tab: tabQuery, onViewChange }: SuperadminPlansSubscriptionsHostInput = {}) {
  const tabs = [
    { id: 'plans', label: 'Pricing Plans', icon: Package, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'subscriptions', label: 'Active Subscriptions', icon: Users, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'features', label: 'Feature Access Control', icon: Shield, color: 'text-warning', bg: 'bg-warning-bg' },
    { id: 'workflow', label: 'Renewal Workflow', icon: Activity, color: 'text-purple', bg: 'bg-purple-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'plans';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab, tabQuery]);
  const [showCreateModal, setShowCreateModal] = useState(false);




  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Sample plans and subscriptions only. Create, edit, duplicate, archive and save are not connected to verified services.</p>
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Package className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <Package className="w-8 h-8" /> Subscription & Plans
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Configure commercial PG software tiers, manage PG subscriptions, and define feature access limits.
            </p>
          </div>
          <button type="button" onClick={() => setShowCreateModal(true)} className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <Package className="w-5 h-5" /> Create New Plan
          </button>
        </div>
      </div>

      <div className="flex">
        
        {/* Tab Content Area */}
        <div className="w-full flex-1 space-y-6">
          
          {/* PLANS TAB */}
          {activeTab === 'plans' && <SuperadminPlansSubscriptionsPricingPlansPanel />}

          {/* SUBSCRIPTIONS TAB */}
          {activeTab === 'subscriptions' && <SuperadminPlansSubscriptionsActiveSubscriptionsPanel />}

          {activeTab === 'features' && <section className="rounded-lg border border-border bg-card p-6 space-y-3"><h2 className="text-xl font-semibold text-text-primary">Feature Access Control</h2><p role="status" className="text-text-secondary">No verified feature-entitlement service or editing panel exists. Review the existing plan features; no access changes are made.</p><button type="button" onClick={() => onViewChange ? onViewChange('plans') : setActiveTab('plans')} className="min-h-[44px] rounded-md border border-border px-4 text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Open pricing plans</button></section>}
          {/* RENEWAL WORKFLOW TAB */}
          {activeTab === 'workflow' && <SuperadminPlansSubscriptionsRenewalPreview />}

        </div>
      </div>

      {showCreateModal && <SuperadminPlansSubscriptionsCreatePreview onClose={()=>setShowCreateModal(false)}/>} 

    </div>
  );
}
