'use client';
import { Suspense } from 'react';
import { SuperadminCommunicationAnnouncementsMain } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminCommunicationAnnouncementsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminCommunicationAnnouncementsMain/></Suspense>;
}
