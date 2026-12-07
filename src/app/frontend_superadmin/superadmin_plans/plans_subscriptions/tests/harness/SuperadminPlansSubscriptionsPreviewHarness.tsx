'use client';
import { Suspense } from 'react';
import { SuperadminPlansSubscriptionsMain } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminPlansSubscriptionsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminPlansSubscriptionsMain/></Suspense>;
}
