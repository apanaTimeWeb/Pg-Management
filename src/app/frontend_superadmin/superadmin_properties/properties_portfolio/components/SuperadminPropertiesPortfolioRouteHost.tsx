'use client';
import { useRouter } from 'next/navigation';
import { SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES, SUPERADMIN_PROPERTIES_PORTFOLIO_LOCAL_TABS } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/config/superadmin_properties_portfolio.url_config';
import { SuperadminPropertiesPortfolioMain } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioMain';
import type { SuperadminPropertiesPortfolioHostInput } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/contracts/host-stubs';

export function SuperadminPropertiesPortfolioRouteHost(input: Omit<SuperadminPropertiesPortfolioHostInput, 'onNavigate' | 'onViewChange'>) {
  const router = useRouter();
  return <SuperadminPropertiesPortfolioMain {...input} onNavigate={href => router.push(href)} onViewChange={next => {
    if (SUPERADMIN_PROPERTIES_PORTFOLIO_LOCAL_TABS.some(tab => tab === next)) router.push(SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.screen + '?view=workspace&tab=' + encodeURIComponent(next));
  }}/>;
}
