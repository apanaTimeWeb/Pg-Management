'use client';
import {useState,useEffect} from 'react';
import {useSearchParams} from 'next/navigation';
import {SuperadminMasterDataCatalogCategories} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/constants/SuperadminMasterDataCatalogCategories';
import type {SuperadminMasterDataCatalogDraft,SuperadminMasterDataCatalogRecord,SuperadminMasterDataCatalogRecords} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/types/SuperadminMasterDataCatalog.types';
import {SuperadminMasterDataCatalogFixture} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/mocks/SuperadminMasterDataCatalogFixture';
export function useSuperadminMasterDataCatalogState(){
 const tab=useSearchParams().get('tab'); const initial=SuperadminMasterDataCatalogCategories.find(x=>x.id===tab)?.id??'pgTypes';
 const [activeMaster,setCategory]=useState<string>(initial),[searchTerm,setSearchTerm]=useState(''),[query,setQuery]=useState('');
 const [isFormOpen,setIsFormOpen]=useState(false),[isDeleteOpen,setIsDeleteOpen]=useState(false);
 const [editRecord,setEditRecord]=useState<SuperadminMasterDataCatalogRecord|null>(null),[deleteRecord,setDeleteRecord]=useState<SuperadminMasterDataCatalogRecord|null>(null);
 const [records,setRecords]=useState<SuperadminMasterDataCatalogRecords>(()=>Object.fromEntries(Object.entries(SuperadminMasterDataCatalogFixture).map(([key,list])=>[key,list.map(row=>({...row}))])));
 const setActiveMaster=(category:string)=>{setCategory(category);setIsFormOpen(false);setIsDeleteOpen(false);setEditRecord(null);setDeleteRecord(null);};
 useEffect(()=>{setActiveMaster(initial);},[initial]);
 useEffect(()=>{const timeout=setTimeout(()=>setQuery(searchTerm.trim().toLowerCase()),300);return()=>clearTimeout(timeout)},[searchTerm]);
 const currentData=(records[activeMaster]??[]).filter(row=>[row.name,row.code].some(v=>v.toLowerCase().includes(query)));
 const handleSave=(draft:SuperadminMasterDataCatalogDraft)=>{setRecords(previous=>{const list=previous[activeMaster]??[];return {...previous,[activeMaster]:editRecord?list.map(row=>row.id===editRecord.id?{...row,...draft}:row):[...list,{...draft,id:Math.max(0,...list.map(row=>row.id))+1}]}});setIsFormOpen(false);};
 const handleDelete=()=>{if(!deleteRecord)return;setRecords(previous=>({...previous,[activeMaster]:(previous[activeMaster]??[]).filter(row=>row.id!==deleteRecord.id)}));setIsDeleteOpen(false);};
 const toggleStatus=(record:SuperadminMasterDataCatalogRecord)=>setRecords(previous=>({...previous,[activeMaster]:(previous[activeMaster]??[]).map(row=>row.id===record.id?{...row,status:row.status==='Active'?'Inactive':'Active'}:row)}));
 return {activeMaster,setActiveMaster,searchTerm,setSearchTerm,isFormOpen,setIsFormOpen,isDeleteOpen,setIsDeleteOpen,editRecord,setEditRecord,deleteRecord,setDeleteRecord,currentData,handleSave,handleDelete,toggleStatus};
}
