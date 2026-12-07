'use client';

import React, { useState, useEffect } from 'react';
import { CreditCard, Receipt, Activity, CheckCircle, XCircle, AlertCircle, RefreshCcw, Landmark, PieChart, Search, Filter, Download, Send, Eye, MoreVertical, X, Check } from 'lucide-react';



import { SUPERADMIN_BILLING_TRANSACTIONS_SOURCE_TABS } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config';
import type { SuperadminBillingTransactionsHostInput } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/contracts/host-stubs';
export function SuperadminBillingTransactionsMain({ navigation, tab: tabQuery, onNavigate, onViewChange }: SuperadminBillingTransactionsHostInput) {
  const resolvedTab = SUPERADMIN_BILLING_TRANSACTIONS_SOURCE_TABS.find(tab => tab === tabQuery) ?? 'transactions';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab, tabQuery]);

  const tabs = [
    { id: 'transactions', label: 'All Transactions', icon: Activity, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'subscriptions', label: 'Subscription Payments', icon: RefreshCcw, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'invoices', label: 'Invoices', icon: Receipt, color: 'text-text-primary', bg: 'bg-primary-subtle' },
    { id: 'refunds', label: 'Refunds Management', icon: AlertCircle, color: 'text-warning', bg: 'bg-warning-bg' },
    { id: 'failed', label: 'Failed Payments', icon: XCircle, color: 'text-danger', bg: 'bg-danger-bg' },
    { id: 'outstanding', label: 'Outstanding Dues', icon: Landmark, color: 'text-purple', bg: 'bg-purple-bg' },
    { id: 'reports', label: 'Revenue Reports', icon: PieChart, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'settlements', label: 'Settlement Reports', icon: Landmark, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'gateways', label: 'Payment Gateways Config', icon: CreditCard, color: 'text-warning', bg: 'bg-warning-bg' },
  ] as const;





  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <CreditCard className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <CreditCard className="w-8 h-8" /> Billing & Payments
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Platform-level revenue, invoices, subscriptions, and refund management.
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" disabled title="Unavailable: verified service required" className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <Landmark className="w-5 h-5" /> Tax / GST Config
            </button>
            <button type="button" disabled title="Unavailable: verified service required" className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <Download className="w-5 h-5" /> Export All
            </button>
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
              onClick={() => { if (tab.id === 'invoices') onNavigate(navigation.invoiceHref); else if (tab.id === 'refunds') onNavigate(navigation.refundHref); else if (onViewChange) onViewChange(tab.id); else setActiveTab(tab.id); }}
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

        {/* Dynamic Content Area */}
        <div className="w-full bg-card border border-border rounded-3xl shadow-sm flex flex-col h-[800px] overflow-hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-8 motion-safe:duration-xslow relative">
          
          {/* INVOICES SECTION */}


          {/* SINGLE INVOICE VIEW */}
{activeTab === 'invoices' && <a href={navigation.invoiceHref} className="block p-4 text-text-primary underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" onClick={event => { if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onNavigate(navigation.invoiceHref); }}>Open Invoices</a>}

          {/* REFUNDS SECTION & FLOW */}


          {/* SINGLE REFUND PROCESSING VIEW (Flow) */}
{activeTab === 'refunds' && <a href={navigation.refundHref} className="block p-4 text-text-primary underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" onClick={event => { if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onNavigate(navigation.refundHref); }}>Open Refunds Management</a>}

          {/* FALLBACK FOR OTHER TABS */}
          {activeTab !== 'invoices' && activeTab !== 'refunds' && (
             <div className="flex items-center justify-center h-full text-text-secondary font-medium flex-col gap-4">
                <PieChart className="w-16 h-16 opacity-20" />
                <p role="status">No verified financial data service for <span className="font-bold text-text-primary uppercase">{activeTab}</span>.</p>
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
