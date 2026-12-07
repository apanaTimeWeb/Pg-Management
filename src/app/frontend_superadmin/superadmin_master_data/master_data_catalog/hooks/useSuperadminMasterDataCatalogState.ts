'use client';
import {useState,useEffect} from 'react';
import {SuperadminMasterDataCatalogCategories} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/constants/superadmin_master_data_catalog_categories.constants';
import type {SuperadminMasterDataCatalogDraft,SuperadminMasterDataCatalogRecord,SuperadminMasterDataCatalogRecords} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/types/superadmin_master_data_catalog.types';
import {SuperadminMasterDataCatalogFixture} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/mocks/SuperadminMasterDataCatalogFixture';
import { superadminMasterDataCatalogDraftSchema } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/schemas/superadmin_master_data_catalog_draft.schemas';
export function useSuperadminMasterDataCatalogState(tab?: string){
 const initial=SuperadminMasterDataCatalogCategories.find(x=>x.id===tab)?.id??'pgTypes';
 const [activeMaster,setCategory]=useState<string>(initial),[searchTerm,setSearchTerm]=useState(''),[query,setQuery]=useState('');
 const [isFormOpen,setIsFormOpen]=useState(false),[isDeleteOpen,setIsDeleteOpen]=useState(false);
 const [editRecord,setEditRecord]=useState<SuperadminMasterDataCatalogRecord|null>(null),[deleteRecord,setDeleteRecord]=useState<SuperadminMasterDataCatalogRecord|null>(null);
 const [records,setRecords]=useState<SuperadminMasterDataCatalogRecords>(()=>Object.fromEntries(Object.entries(SuperadminMasterDataCatalogFixture).map(([key,list])=>[key,list.map(row=>({...row}))])));
 const setActiveMaster=(category:string)=>{setCategory(category);setIsFormOpen(false);setIsDeleteOpen(false);setEditRecord(null);setDeleteRecord(null);};
 useEffect(()=>{setActiveMaster(initial);},[initial]);
 useEffect(()=>{const timeout=setTimeout(()=>setQuery(searchTerm.trim().toLowerCase()),300);return()=>clearTimeout(timeout)},[searchTerm]);
 const currentData=(records[activeMaster]??[]).filter(row=>[row.name,row.code].some(v=>v.toLowerCase().includes(query)));
 const handleSave=(draft:SuperadminMasterDataCatalogDraft): string | null=>{
   const parsed=superadminMasterDataCatalogDraftSchema.safeParse(draft);
   if(!parsed.success)return 'Enter a valid name and short code.';
   const normalized=parsed.data;
   const list=records[activeMaster]??[];
   if(list.some(row=>row.id!==editRecord?.id && row.code.trim().toUpperCase()===normalized.code))return 'This code already exists in the current category.';
   setRecords(previous=>{const rows=previous[activeMaster]??[];return {...previous,[activeMaster]:editRecord?rows.map(row=>row.id===editRecord.id?{...row,...normalized}:row):[...rows,{...normalized,id:Math.max(0,...rows.map(row=>row.id))+1}]}});
   setIsFormOpen(false);
   return null;
 };
 const handleDelete=(category: string, id: number)=>{setRecords(previous=>({...previous,[category]:(previous[category]??[]).filter(row=>row.id!==id)}));setIsDeleteOpen(false);setDeleteRecord(null);};
 const toggleStatus=(record:SuperadminMasterDataCatalogRecord)=>setRecords(previous=>({...previous,[activeMaster]:(previous[activeMaster]??[]).map(row=>row.id===record.id?{...row,status:row.status==='Active'?'Inactive':'Active'}:row)}));
 return {activeMaster,setActiveMaster,searchTerm,setSearchTerm,isFormOpen,setIsFormOpen,isDeleteOpen,setIsDeleteOpen,editRecord,setEditRecord,deleteRecord,setDeleteRecord,currentData,handleSave,handleDelete,toggleStatus};
}
