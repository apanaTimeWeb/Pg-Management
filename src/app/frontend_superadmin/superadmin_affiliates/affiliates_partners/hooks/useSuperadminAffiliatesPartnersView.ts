'use client';
import { SuperadminAffiliatesPartnersViews } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/constants/SuperadminAffiliatesPartnersViews';
export function useSuperadminAffiliatesPartnersView(tab?: string){
  return SuperadminAffiliatesPartnersViews.find(view=>view.id===tab) ?? SuperadminAffiliatesPartnersViews[0];
}
