'use client';
import { BarChart3 } from 'lucide-react';
import { useSuperadminMarketingLeadsView } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/hooks/useSuperadminMarketingLeadsView';
import { SuperadminMarketingLeadsUnavailable } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/components/SuperadminMarketingLeadsUnavailable';
import type { SuperadminMarketingLeadsHostInput } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/contracts/host-stubs';
export function SuperadminMarketingLeadsMain({ tab }: SuperadminMarketingLeadsHostInput = {}){
 const view=useSuperadminMarketingLeadsView(tab);
 return <section className="space-y-4"><header className="rounded-xl border border-border bg-card p-6"><h1 className="flex flex-wrap items-center gap-2 text-xl font-semibold text-text-primary"><BarChart3 size={18} aria-hidden="true"/>Marketing & Leads</h1><p className="mt-2 text-sm text-text-secondary">Manage prospective PGs, website SEO, and promotional banners.</p></header><SuperadminMarketingLeadsUnavailable label={view.label}/></section>;
}
