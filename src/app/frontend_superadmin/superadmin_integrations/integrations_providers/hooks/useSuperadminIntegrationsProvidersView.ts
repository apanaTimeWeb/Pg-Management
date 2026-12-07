'use client';
import { SuperadminIntegrationsProvidersViews } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/constants/superadmin_integrations_providers_views.constants';
export function useSuperadminIntegrationsProvidersView(tab?: string){
  return SuperadminIntegrationsProvidersViews.find(view=>view.id===tab) ?? SuperadminIntegrationsProvidersViews[0];
}
