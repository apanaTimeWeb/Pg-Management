'use client';
import { SUPERADMIN_TICKETS_HELPDESK_PREVIEW_SCENARIOS, resolvePreviewScenario } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/mocks/scenarios/superadmin_tickets_helpdesk.scenarios';
import type { SuperadminTicketsHelpdeskPreviewScenario } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/mocks/scenarios/superadmin_tickets_helpdesk.scenarios';
import { Suspense, useState } from 'react';
import { SuperadminTicketsHelpdeskMain } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskMain';

// Existing source preview, not a real API or permission test.
// Optional source-backed sample inputs; no host service or router required by this preview.
import type { SuperadminTicketsHelpdeskPreviewInput } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/contracts/host-stubs';
export function SuperadminTicketsHelpdeskPreviewHarness(input: SuperadminTicketsHelpdeskPreviewInput = {}) {
  const [scenario, setScenario] = useState<SuperadminTicketsHelpdeskPreviewScenario>(SUPERADMIN_TICKETS_HELPDESK_PREVIEW_SCENARIOS.ACTIVE_RECORDS);
  const displayInput: SuperadminTicketsHelpdeskPreviewInput = scenario === SUPERADMIN_TICKETS_HELPDESK_PREVIEW_SCENARIOS.EMPTY_DATA ? { ...input, tickets: [], stats: [] } : input;
  return <section className="min-w-0 space-y-3">
    <label className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">Preview scenario
      <select aria-label="Preview scenario" className="min-h-[44px] rounded-md border border-border bg-card px-3 text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" value={scenario} onChange={event => setScenario(resolvePreviewScenario(event.target.value))}>
        <option value={SUPERADMIN_TICKETS_HELPDESK_PREVIEW_SCENARIOS.ACTIVE_RECORDS}>ACTIVE_RECORDS</option>
        <option value={SUPERADMIN_TICKETS_HELPDESK_PREVIEW_SCENARIOS.EMPTY_DATA}>EMPTY_DATA</option>
      </select>
    </label>
    <p className="text-sm text-text-secondary">Local display fixtures only. HTTP error, permission and timeout scenarios require a verified transport contract.</p>
    <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminTicketsHelpdeskMain key={scenario} {...displayInput}/></Suspense>
  </section>;
}
