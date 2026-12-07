'use client';
import {useEffect,useState} from 'react';
import type {SuperadminBillingTransactionsSampleView} from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/types/superadmin_billing_transactions.types';
import {SuperadminBillingTransactionsSamples} from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/mocks/SuperadminBillingTransactionsSamples';
import {filterSuperadminBillingTransactionsSamples} from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/utils/SuperadminBillingTransactionsFilter';
export function useSuperadminBillingTransactionsSamples(){const [searchTerm,setSearchTerm]=useState('');const [activeTab,setActiveTab]=useState<SuperadminBillingTransactionsSampleView>('Overview');const [debounced,setDebounced]=useState('');useEffect(()=>{const timer=setTimeout(()=>setDebounced(searchTerm),300);return()=>clearTimeout(timer)},[searchTerm]);return {searchTerm,setSearchTerm,activeTab,setActiveTab,filteredData:filterSuperadminBillingTransactionsSamples(SuperadminBillingTransactionsSamples,activeTab,debounced)};}
