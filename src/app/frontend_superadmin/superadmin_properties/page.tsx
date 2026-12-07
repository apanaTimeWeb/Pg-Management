// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/config/superadmin_properties_portfolio.url_config';
import { SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/config/superadmin_properties_onboarding.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  if(query.get('tab')==='add'){query.delete('tab');redirect(SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES.root+(query.size?'?'+query.toString():''));}
  const suffix = query.toString();
  redirect(SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.screen + (suffix ? '?' + suffix : ''));
}
