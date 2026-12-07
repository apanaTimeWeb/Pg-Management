'use client';
import {useEffect,useState} from 'react';
import type {SuperadminPropertiesPortfolioRecord,SuperadminPropertiesPortfolioView} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/types/superadmin_properties_portfolio.types';
import {SuperadminPropertiesPortfolioFixture} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/mocks/SuperadminPropertiesPortfolioFixture';
import {filterSuperadminPropertiesPortfolio} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/utils/SuperadminPropertiesPortfolioFilter';
const views:readonly SuperadminPropertiesPortfolioView[]=['all','pending','suspended','archived','add'];

/**
 * Owns the local portfolio view and debounced sample search.
 * Depends only on supplied route selection, optional host callback and local fixtures.
 * A selection is resolved by identity and originating view so route changes cannot render stale details.
 * Never persists records or authorizes access.
 */
export function useSuperadminPropertiesPortfolioSelection(raw?: string, onViewChange?: (tab: string) => void) {
  const initial=views.find(v=>v===raw)??'all';
  const [local,setLocal]=useState({input:initial,view:initial});
  const [selection,setSelection]=useState<{id:string;view:SuperadminPropertiesPortfolioView}|null>(null);
  const [search,setSearch]=useState(''),[query,setQuery]=useState('');
  const activeTab=onViewChange||local.input!==initial?initial:local.view;
  const setActiveTab=(tab:SuperadminPropertiesPortfolioView)=>{
    if(onViewChange)onViewChange(tab);
    else setLocal({input:initial,view:tab});
    setSelection(null);
  };
  useEffect(()=>{setLocal({input:initial,view:initial});setSelection(null);},[initial]);
  useEffect(()=>{const timer=setTimeout(()=>setQuery(search),300);return()=>clearTimeout(timer);},[search]);
  const selectedPG=selection?.view===activeTab
    ? filterSuperadminPropertiesPortfolio(SuperadminPropertiesPortfolioFixture,activeTab,'').find(row=>row.id===selection.id)??null
    : null;
  const unavailable=selection!==null&&selectedPG===null;
  useEffect(()=>{if(unavailable)setSelection(null);},[unavailable]);
  const setSelectedPG=(record:SuperadminPropertiesPortfolioRecord|null)=>setSelection(record?{id:record.id,view:activeTab}:null);
  return {activeTab,setActiveTab,selectedPG,setSelectedPG,search,setSearch,filteredPGs:filterSuperadminPropertiesPortfolio(SuperadminPropertiesPortfolioFixture,activeTab,query)};
}
