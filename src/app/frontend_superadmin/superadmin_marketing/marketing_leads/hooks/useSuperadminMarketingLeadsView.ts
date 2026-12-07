'use client';
import { SuperadminMarketingLeadsViews } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/constants/SuperadminMarketingLeadsViews';
export function useSuperadminMarketingLeadsView(tab?: string){
  return SuperadminMarketingLeadsViews.find(view=>view.id===tab) ?? SuperadminMarketingLeadsViews[0];
}
