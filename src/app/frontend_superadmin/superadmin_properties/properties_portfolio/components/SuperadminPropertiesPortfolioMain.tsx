'use client';

import {useSuperadminPropertiesPortfolioSelection} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/hooks/useSuperadminPropertiesPortfolioSelection';
import { Building2, Download, Plus } from 'lucide-react';
import { SuperadminPropertiesPortfolioList } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioList';
import { SuperadminPropertiesPortfolioSelected } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioSelected';

import type { SuperadminPropertiesPortfolioHostInput } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/contracts/host-stubs';
export function SuperadminPropertiesPortfolioMain({ navigation, tab, onNavigate, onViewChange }: SuperadminPropertiesPortfolioHostInput) {
  const {activeTab,setActiveTab,selectedPG,setSelectedPG,search,setSearch,filteredPGs}=useSuperadminPropertiesPortfolioSelection(tab, onViewChange);






  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Property samples only; actual property and authorization services are not connected.</p>
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Building2 className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <Building2 className="w-8 h-8" /> PG / Organization Management
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              The core module for Superadmin. Manage all PG registrations, onboarding flows, and monitoring.
            </p>
          </div>
          <div className="flex gap-3">
            <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <Download className="w-5 h-5" /> Export Data
            </button>
            <button type="button" onClick={() => onNavigate(navigation.onboardingHref)} className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <Plus className="w-5 h-5" /> Add New PG
            </button>
          </div>
        </div>
      </div>

      {!selectedPG && activeTab !== 'add' && <SuperadminPropertiesPortfolioList activeTab={activeTab} setActiveTab={setActiveTab} openOnboarding={() => onNavigate(navigation.onboardingHref)} search={search} setSearch={setSearch} filteredPGs={filteredPGs} setSelectedPG={setSelectedPG} />}

      {/* ADD NEW PG FLOW */}
{activeTab === 'add' && <a href={navigation.onboardingHref} className="block p-4 underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" onClick={event => { if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onNavigate(navigation.onboardingHref); }}>Open property onboarding</a>}

      {/* SINGLE PG DETAILED OVERVIEW */}
      {selectedPG && <SuperadminPropertiesPortfolioSelected selectedPG={selectedPG} setSelectedPG={setSelectedPG} />}

    </div>
  );
}
