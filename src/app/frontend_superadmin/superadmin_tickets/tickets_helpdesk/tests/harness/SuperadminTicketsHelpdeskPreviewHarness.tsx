'use client';
import { Suspense } from 'react';
import { SuperadminTicketsHelpdeskMain } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskMain';

// Existing source preview, not a real API or permission test.
// Optional source-backed sample inputs; no host service or router required by this preview.
import type { SuperadminTicketsHelpdeskPreviewInput } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/contracts/host-stubs';
export function SuperadminTicketsHelpdeskPreviewHarness(input: SuperadminTicketsHelpdeskPreviewInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminTicketsHelpdeskMain {...input}/></Suspense>;
}
