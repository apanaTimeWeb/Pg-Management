'use client';
import { SuperadminIntegrationsProvidersViews } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/constants/SuperadminIntegrationsProvidersViews';
export function useSuperadminIntegrationsProvidersView(tab?: string){
  return SuperadminIntegrationsProvidersViews.find(view=>view.id===tab) ?? SuperadminIntegrationsProvidersViews[0];
}
