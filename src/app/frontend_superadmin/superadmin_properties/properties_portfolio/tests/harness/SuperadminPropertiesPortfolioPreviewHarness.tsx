'use client';
import { Suspense } from 'react';
import { SuperadminPropertiesPortfolioMain } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/components/SuperadminPropertiesPortfolioMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminPropertiesPortfolioPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminPropertiesPortfolioMain navigation={{onboardingHref: '/frontend_superadmin/superadmin_properties/properties_onboarding'}}/></Suspense>;
}
