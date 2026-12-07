'use client';
import {useEffect,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import type {SuperadminPropertiesPortfolioRecord,SuperadminPropertiesPortfolioView} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/types/SuperadminPropertiesPortfolio.types';
import {SuperadminPropertiesPortfolioFixture} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/mocks/SuperadminPropertiesPortfolioFixture';
import {filterSuperadminPropertiesPortfolio} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/utils/SuperadminPropertiesPortfolioFilter';
const views:readonly SuperadminPropertiesPortfolioView[]=['all','pending','suspended','archived','add'];
export function useSuperadminPropertiesPortfolioSelection(){const raw=useSearchParams().get('tab');const initial=views.find(v=>v===raw)??'all';const [activeTab,setTab]=useState<SuperadminPropertiesPortfolioView>(initial),[selectedPG,setSelectedPG]=useState<SuperadminPropertiesPortfolioRecord|null>(null),[search,setSearch]=useState(''),[query,setQuery]=useState('');const setActiveTab=(tab:SuperadminPropertiesPortfolioView)=>{setTab(tab);setSelectedPG(null);};useEffect(()=>{setTab(initial);setSelectedPG(null);},[initial]);useEffect(()=>{const timer=setTimeout(()=>setQuery(search),300);return()=>clearTimeout(timer)},[search]);return {activeTab,setActiveTab,selectedPG,setSelectedPG,search,setSearch,filteredPGs:filterSuperadminPropertiesPortfolio(SuperadminPropertiesPortfolioFixture,activeTab,query)};}
