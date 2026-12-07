'use client';
import { useSearchParams } from 'next/navigation';
import { SuperadminMarketingLeadsViews } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/constants/SuperadminMarketingLeadsViews';
export function useSuperadminMarketingLeadsView(){
  const params=useSearchParams();
  return SuperadminMarketingLeadsViews.find(view=>view.id===params.get('tab')) ?? SuperadminMarketingLeadsViews[0];
}
