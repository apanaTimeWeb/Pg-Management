'use client';
import { Suspense } from 'react';
import { SuperadminPropertiesPortfolioMain } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioMain';

// Existing source preview, not a real API or permission test.
// The preview receives the actual route input and navigation callback.
import type { SuperadminPropertiesPortfolioHostInput } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/contracts/host-stubs';
export function SuperadminPropertiesPortfolioPreviewHarness(input: Pick<SuperadminPropertiesPortfolioHostInput, 'tab' | 'onNavigate' | 'onViewChange'>) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminPropertiesPortfolioMain {...input} navigation={{onboardingHref: '/frontend_superadmin/superadmin_properties/properties_onboarding'}}/></Suspense>;
}
