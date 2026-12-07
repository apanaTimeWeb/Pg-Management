'use client';
import { Suspense } from 'react';
import { SuperadminLoginAuthenticationMain } from '@/app/frontend_superadmin/superadmin_login/login_authentication/components/SuperadminLoginAuthenticationMain';

// Existing source preview, not a real API or permission test.
// Test-only fail-closed sign-in: no browser credential or session access.
import type { SuperadminLoginAuthenticationHostInput } from '@/app/frontend_superadmin/superadmin_login/login_authentication/contracts/host-stubs';
function unavailableSignIn(): never { throw new Error('Authentication unavailable in preview'); }
export function SuperadminLoginAuthenticationPreviewHarness({ onNavigate }: Pick<SuperadminLoginAuthenticationHostInput, 'onNavigate'>) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminLoginAuthenticationMain signIn={unavailableSignIn} onNavigate={onNavigate} themeToggle={null} navigation={{dashboardHref: '/frontend_superadmin/superadmin_dashboard/dashboard_overview'}}/></Suspense>;
}
