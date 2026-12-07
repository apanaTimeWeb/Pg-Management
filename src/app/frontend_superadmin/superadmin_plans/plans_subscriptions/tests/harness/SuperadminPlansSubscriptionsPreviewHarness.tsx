'use client';
import { Suspense } from 'react';
import { SuperadminPlansSubscriptionsMain } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no Next navigation shim is needed by this harness.
import type { SuperadminPlansSubscriptionsHostInput } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/contracts/host-stubs';
export function SuperadminPlansSubscriptionsPreviewHarness(input: SuperadminPlansSubscriptionsHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminPlansSubscriptionsMain {...input}/></Suspense>;
}
