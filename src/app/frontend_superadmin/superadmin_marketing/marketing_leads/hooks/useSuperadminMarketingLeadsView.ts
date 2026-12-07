'use client';
import { SuperadminMarketingLeadsViews } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/constants/superadmin_marketing_leads_views.constants';
export function useSuperadminMarketingLeadsView(tab?: string){
  return SuperadminMarketingLeadsViews.find(view=>view.id===tab) ?? SuperadminMarketingLeadsViews[0];
}
