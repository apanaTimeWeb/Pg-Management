'use client';
import { useSearchParams } from 'next/navigation';
import { SuperadminIntegrationsProvidersViews } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/constants/SuperadminIntegrationsProvidersViews';
export function useSuperadminIntegrationsProvidersView(){
  const params=useSearchParams();
  return SuperadminIntegrationsProvidersViews.find(view=>view.id===params.get('tab')) ?? SuperadminIntegrationsProvidersViews[0];
}
