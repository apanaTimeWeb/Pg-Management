'use client';
import { Users } from 'lucide-react';
import { useSuperadminAffiliatesPartnersView } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/hooks/useSuperadminAffiliatesPartnersView';
import { SuperadminAffiliatesPartnersUnavailable } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/components/SuperadminAffiliatesPartnersUnavailable';
import type { SuperadminAffiliatesPartnersHostInput } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/contracts/host-stubs';
export function SuperadminAffiliatesPartnersMain({ tab }: SuperadminAffiliatesPartnersHostInput = {}){
 const view=useSuperadminAffiliatesPartnersView(tab);
 return <section className="space-y-4"><header className="rounded-xl border border-border bg-card p-6"><h1 className="flex flex-wrap items-center gap-2 text-xl font-semibold text-text-primary"><Users size={18} aria-hidden="true"/>Affiliates Program</h1><p className="mt-2 text-sm text-text-secondary">Manage partner commissions and referral tracking.</p></header><SuperadminAffiliatesPartnersUnavailable label={view.label}/></section>;
}
