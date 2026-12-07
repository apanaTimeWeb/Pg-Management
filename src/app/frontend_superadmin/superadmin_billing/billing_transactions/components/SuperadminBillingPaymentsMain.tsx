// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CreditCard, Receipt, Activity, CheckCircle, XCircle, AlertCircle, RefreshCcw, Landmark, PieChart, Search, Filter, Download, Send, Eye, MoreVertical, X, Check } from 'lucide-react';

import { SUPERADMIN_BILLING_INVOICES_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/config/superadmin_billing_invoices.url_config';

import { SUPERADMIN_BILLING_REFUNDS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/config/superadmin_billing_refunds.url_config';

export function SuperadminBillingPaymentsMain() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabQuery = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabQuery || 'transactions');

  useEffect(() => {
    setActiveTab(tabQuery || 'transactions');
  }, [tabQuery]);

  const tabs = [
    { id: 'transactions', label: 'All Transactions', icon: Activity, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'subscriptions', label: 'Subscription Payments', icon: RefreshCcw, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'invoices', label: 'Invoices', icon: Receipt, color: 'text-theme-primary', bg: 'bg-primary-subtle' },
    { id: 'refunds', label: 'Refunds Management', icon: AlertCircle, color: 'text-warning', bg: 'bg-warning-bg' },
    { id: 'failed', label: 'Failed Payments', icon: XCircle, color: 'text-danger', bg: 'bg-danger-bg' },
    { id: 'outstanding', label: 'Outstanding Dues', icon: Landmark, color: 'text-purple', bg: 'bg-purple-bg' },
    { id: 'reports', label: 'Revenue Reports', icon: PieChart, color: 'text-info', bg: 'bg-info-bg' },
  ];





  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-theme-primary to-theme-primary-hover text-white rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700">
          <CreditCard className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <CreditCard className="w-8 h-8" /> Billing & Payments
            </h1>
            <p className="text-white/80 font-medium max-w-xl">
              Platform-level revenue, invoices, subscriptions, and refund management.
            </p>
          </div>
          <div className="flex gap-3">
            <button disabled title="Unavailable: verified service required" className="bg-white/20 backdrop-blur text-white border border-white/30 px-6 py-3 rounded-xl font-bold shadow-md hover:bg-white/30 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Landmark className="w-5 h-5" /> Tax / GST Config
            </button>
            <button disabled title="Unavailable: verified service required" className="bg-white/20 backdrop-blur text-white border border-white/30 px-6 py-3 rounded-xl font-bold shadow-md hover:bg-white/90 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-5 h-5" /> Export All
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border/50 rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { if (tab.id === 'invoices') router.push(SUPERADMIN_BILLING_INVOICES_ROUTES.root); else if (tab.id === 'refunds') router.push(SUPERADMIN_BILLING_REFUNDS_ROUTES.root); else setActiveTab(tab.id); }}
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

        {/* Dynamic Content Area */}
        <div className="w-full bg-card border border-border/50 rounded-3xl shadow-sm flex flex-col h-[800px] overflow-hidden animate-in fade-in slide-in-from-right-8 duration-500 relative">
          
          {/* INVOICES SECTION */}


          {/* SINGLE INVOICE VIEW */}
{activeTab === 'invoices' && <Link href={SUPERADMIN_BILLING_INVOICES_ROUTES.root} className="block p-4 text-text-primary underline">Open Invoices</Link>}

          {/* REFUNDS SECTION & FLOW */}


          {/* SINGLE REFUND PROCESSING VIEW (Flow) */}
{activeTab === 'refunds' && <Link href={SUPERADMIN_BILLING_REFUNDS_ROUTES.root} className="block p-4 text-text-primary underline">Open Refunds Management</Link>}

          {/* FALLBACK FOR OTHER TABS */}
          {activeTab !== 'invoices' && activeTab !== 'refunds' && (
             <div className="flex items-center justify-center h-full text-secondary font-medium flex-col gap-4">
                <PieChart className="w-16 h-16 opacity-20" />
                <p>No verified financial data service for <span className="font-bold text-primary uppercase">{activeTab}</span>.</p>
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
