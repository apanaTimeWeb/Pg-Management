'use client';
import { Server } from 'lucide-react';
import { useSuperadminIntegrationsProvidersView } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/hooks/useSuperadminIntegrationsProvidersView';
import { SuperadminIntegrationsProvidersUnavailable } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/components/SuperadminIntegrationsProvidersUnavailable';
import type { SuperadminIntegrationsProvidersHostInput } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/contracts/host-stubs';
export function SuperadminIntegrationsProvidersMain({ tab }: SuperadminIntegrationsProvidersHostInput = {}){
 const view=useSuperadminIntegrationsProvidersView(tab);
 return <section className="space-y-4"><header className="rounded-xl border border-border bg-card p-6"><h1 className="flex flex-wrap items-center gap-2 text-xl font-semibold text-text-primary"><Server size={18} aria-hidden="true"/>API & Integrations</h1><p className="mt-2 text-sm text-text-secondary">Configure third-party gateways, webhooks, and device APIs.</p></header><SuperadminIntegrationsProvidersUnavailable label={view.label}/></section>;
}
