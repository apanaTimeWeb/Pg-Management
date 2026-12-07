// Contract gap is not an empty database response.
import { Users } from 'lucide-react';
export function SuperadminAffiliatesPartnersUnavailable({label}:{label:string}){
 return <section aria-labelledby="affiliates_partners-contract-heading" className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card p-6 text-center"><Users size={32} aria-hidden="true" className="text-text-secondary"/><h2 id="affiliates_partners-contract-heading" className="text-lg font-semibold text-text-primary">{label}</h2><p role="status" className="max-w-md text-sm text-text-secondary">No data configured. The existing source declares this view, but its backend contract and availability are not verified.</p><p className="text-sm text-text-secondary">Premium setup was mentioned in the original preview; no entitlement is asserted.</p></section>;
}
