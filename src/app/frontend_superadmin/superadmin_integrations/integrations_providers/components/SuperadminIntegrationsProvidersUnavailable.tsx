// Contract gap is not an empty database response.
import { Server } from 'lucide-react';
export function SuperadminIntegrationsProvidersUnavailable({label}:{label:string}){
 return <section aria-labelledby="integrations_providers-contract-heading" className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card p-6 text-center"><Server size={32} aria-hidden="true" className="text-text-secondary"/><h2 id="integrations_providers-contract-heading" className="text-lg font-semibold text-text-primary">{label}</h2><p role="status" className="max-w-md text-sm text-text-secondary">No data configured. The existing source declares this view, but its backend contract and availability are not verified.</p><p className="text-sm text-text-secondary">Premium setup was mentioned in the original preview; no entitlement is asserted.</p></section>;
}
