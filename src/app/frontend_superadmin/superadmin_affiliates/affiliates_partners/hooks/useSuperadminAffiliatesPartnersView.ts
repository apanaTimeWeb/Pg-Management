'use client';
import { useSearchParams } from 'next/navigation';
import { SuperadminAffiliatesPartnersViews } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/constants/SuperadminAffiliatesPartnersViews';
export function useSuperadminAffiliatesPartnersView(){
  const params=useSearchParams();
  return SuperadminAffiliatesPartnersViews.find(view=>view.id===params.get('tab')) ?? SuperadminAffiliatesPartnersViews[0];
}
