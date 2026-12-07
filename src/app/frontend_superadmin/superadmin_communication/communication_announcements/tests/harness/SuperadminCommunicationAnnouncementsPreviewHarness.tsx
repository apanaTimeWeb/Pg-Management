'use client';
import { Suspense } from 'react';
import { SuperadminCommunicationAnnouncementsMain } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsMain';

// Existing source preview, not a real API or permission test.
// Route input is explicit; no Next.js navigation shim is needed.
import type { SuperadminCommunicationAnnouncementsHostInput } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/contracts/host-stubs';
export function SuperadminCommunicationAnnouncementsPreviewHarness(input: SuperadminCommunicationAnnouncementsHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminCommunicationAnnouncementsMain {...input}/></Suspense>;
}
