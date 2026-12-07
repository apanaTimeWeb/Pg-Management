'use client';
import { Suspense } from 'react';
import { SuperadminAuditSecurityMain } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditSecurityMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminAuditLogsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminAuditSecurityMain/></Suspense>;
}
