'use client';
import { SuperadminAffiliatesPartnersViews } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/constants/superadmin_affiliates_partners_views.constants';
export function useSuperadminAffiliatesPartnersView(tab?: string){
  return SuperadminAffiliatesPartnersViews.find(view=>view.id===tab) ?? SuperadminAffiliatesPartnersViews[0];
}
