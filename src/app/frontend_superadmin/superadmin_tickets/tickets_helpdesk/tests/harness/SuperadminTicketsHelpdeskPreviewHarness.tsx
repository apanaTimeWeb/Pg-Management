'use client';
import { Suspense } from 'react';
import { SuperadminSupportHelpdeskMain } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminSupportHelpdeskMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminTicketsHelpdeskPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminSupportHelpdeskMain/></Suspense>;
}
