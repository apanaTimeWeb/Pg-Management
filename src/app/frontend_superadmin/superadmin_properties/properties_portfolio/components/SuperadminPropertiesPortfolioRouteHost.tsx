'use client';
import { useRouter } from 'next/navigation';
import { SuperadminPropertiesPortfolioMain } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioMain';
import type { SuperadminPropertiesPortfolioHostInput } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/contracts/host-stubs';

export function SuperadminPropertiesPortfolioRouteHost(input: Omit<SuperadminPropertiesPortfolioHostInput, 'onNavigate'>) {
  const router = useRouter();
  return <SuperadminPropertiesPortfolioMain {...input} onNavigate={href => router.push(href)}/>;
}
