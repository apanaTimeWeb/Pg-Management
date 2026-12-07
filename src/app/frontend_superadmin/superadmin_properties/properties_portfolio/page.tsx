import { resolveSuperadminSourceView, superadminExtractedWorkflowHref } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import {Suspense} from 'react';
import {redirect} from 'next/navigation';
import Link from 'next/link';
import {SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES, SUPERADMIN_PROPERTIES_PORTFOLIO_SOURCE_TABS} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/config/superadmin_properties_portfolio.url_config';
import { SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/config/superadmin_properties_onboarding.url_config';
import Legacy from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioLegacyRecords';
import {SuperadminPropertiesPortfolioRouteHost} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioRouteHost';
export default async function SuperadminPropertiesPortfolioPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const params=await searchParams;
  const { workspace, tab } = resolveSuperadminSourceView(params, SUPERADMIN_PROPERTIES_PORTFOLIO_SOURCE_TABS);
  if (workspace && tab === 'add') redirect(superadminExtractedWorkflowHref(SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES.root, params));
  return <section className="space-y-4"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing property demonstration only; production property services are not connected.</p><Link href={SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{workspace?'Open archived sample records':'Open property workspace'}</Link><Suspense fallback={<p role="status">Loading…</p>}>{!workspace?<Legacy/>:<SuperadminPropertiesPortfolioRouteHost tab={tab} navigation={{onboardingHref: SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES.root}}/>}</Suspense></section>;}
