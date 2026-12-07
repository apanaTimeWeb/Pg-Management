'use client';

import {useSuperadminPropertiesPortfolioSelection} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/hooks/useSuperadminPropertiesPortfolioSelection';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, Download, Plus } from 'lucide-react';
import { SuperadminPropertiesPortfolioList } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioList';
import { SuperadminPropertiesPortfolioSelected } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioSelected';

import type { SuperadminPropertiesPortfolioNavigation } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/contracts/SuperadminPropertiesPortfolioNavigation';
export function SuperadminPropertiesPortfolioMain({ navigation }: { navigation: SuperadminPropertiesPortfolioNavigation }) {
  const router = useRouter();
  const {activeTab,setActiveTab,selectedPG,setSelectedPG,search,setSearch,filteredPGs}=useSuperadminPropertiesPortfolioSelection();






  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Property samples only; actual property and authorization services are not connected.</p>
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-theme-primary to-theme-primary-hover text-white rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700">
          <Building2 className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <Building2 className="w-8 h-8" /> PG / Organization Management
            </h1>
            <p className="text-white/80 font-medium max-w-xl">
              The core module for Superadmin. Manage all PG registrations, onboarding flows, and monitoring.
            </p>
          </div>
          <div className="flex gap-3">
            <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-white/20 backdrop-blur text-white border border-white/30 px-6 py-3 rounded-xl font-bold shadow-md hover:bg-white/30 transition-colors flex items-center gap-2">
              <Download className="w-5 h-5" /> Export Data
            </button>
            <button onClick={() => router.push(navigation.onboardingHref)} className="bg-white/20 backdrop-blur text-white border border-white/30 px-6 py-3 rounded-xl font-bold shadow-md hover:bg-white/90 transition-colors flex items-center gap-2">
              <Plus className="w-5 h-5" /> Add New PG
            </button>
          </div>
        </div>
      </div>

      {!selectedPG && activeTab !== 'add' && <SuperadminPropertiesPortfolioList activeTab={activeTab} setActiveTab={setActiveTab} openOnboarding={() => router.push(navigation.onboardingHref)} search={search} setSearch={setSearch} filteredPGs={filteredPGs} setSelectedPG={setSelectedPG} />}

      {/* ADD NEW PG FLOW */}
{activeTab === 'add' && <Link href={navigation.onboardingHref} className="block p-4 underline">Open property onboarding</Link>}

      {/* SINGLE PG DETAILED OVERVIEW */}
      {selectedPG && <SuperadminPropertiesPortfolioSelected selectedPG={selectedPG} setSelectedPG={setSelectedPG} />}

    </div>
  );
}
