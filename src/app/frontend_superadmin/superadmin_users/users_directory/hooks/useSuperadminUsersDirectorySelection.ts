'use client';
import {useEffect,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import type {SuperadminUsersDirectoryRecord,SuperadminUsersDirectoryView} from '@/app/frontend_superadmin/superadmin_users/users_directory/types/SuperadminUsersDirectory.types';
import {SuperadminUsersDirectoryFixture} from '@/app/frontend_superadmin/superadmin_users/users_directory/mocks/SuperadminUsersDirectoryFixture';
import {filterSuperadminUsersDirectory} from '@/app/frontend_superadmin/superadmin_users/users_directory/utils/SuperadminUsersDirectoryFilter';
const views:readonly SuperadminUsersDirectoryView[]=['all','students','managers','cooks','pending','suspended'];
export function useSuperadminUsersDirectorySelection(){const params=useSearchParams();const raw=params.get('tab');const view=views.find(item=>item===raw)??'all';const [selected,setSelected]=useState<SuperadminUsersDirectoryRecord|null>(null);const [search,setSearch]=useState('');const [debounced,setDebounced]=useState('');useEffect(()=>{const timeout=setTimeout(()=>setDebounced(search),300);return()=>clearTimeout(timeout);},[search]);useEffect(()=>{setSelected(null);},[view]);return {view,selected,select:setSelected,search,setSearch,records:filterSuperadminUsersDirectory(SuperadminUsersDirectoryFixture,view,debounced)};}
