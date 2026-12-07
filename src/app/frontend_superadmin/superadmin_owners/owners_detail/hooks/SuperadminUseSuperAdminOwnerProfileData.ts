'use client';
import { useMemo } from 'react';
import { MOCK_OWNERS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_owners';
import type { Owner360Data } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/types/SuperadminOwnersDetail.types';
// Legacy preview fixture only; never substitute a different owner for an unknown id.
export function SuperadminUseSuperAdminOwnerProfileData(id:string) {
  const data = useMemo<Owner360Data|null>(()=>{
    const owner = MOCK_OWNERS.find(item=>item.id===id);
    if(!owner)return null;
    return {owner,properties:[],managersCount:0,studentsCount:0,recentPayments:[],tickets:[]};
  },[id]);
  return {data,loading:false,refetch:()=>undefined};
}
