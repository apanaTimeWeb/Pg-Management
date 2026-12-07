'use client';
import { Suspense, useState } from 'react';
import { SuperadminDashboardOverviewMain } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/components/SuperadminDashboardOverviewMain';

// Existing source preview, not a real API or permission test.
// Optional source-backed fixture inputs; no host service or router required by this preview.
import type { SuperadminDashboardOverviewPreviewInput } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/contracts/host-stubs';
export function SuperadminDashboardOverviewPreviewHarness(input: SuperadminDashboardOverviewPreviewInput = {}) {
  const [scenario, setScenario] = useState<'ACTIVE_RECORDS' | 'EMPTY_DATA'>('ACTIVE_RECORDS');
  const displayInput: SuperadminDashboardOverviewPreviewInput = scenario === 'EMPTY_DATA' ? { ...input, mainWidgets: [], subWidgets: [], revenueWidgets: [] } : input;
  return <section className="min-w-0 space-y-3">
    <label className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">Preview scenario
      <select aria-label="Preview scenario" className="min-h-11 rounded-md border border-border bg-card px-3 text-text-primary" value={scenario} onChange={event => setScenario(event.target.value === 'EMPTY_DATA' ? 'EMPTY_DATA' : 'ACTIVE_RECORDS')}>
        <option value="ACTIVE_RECORDS">ACTIVE_RECORDS</option>
        <option value="EMPTY_DATA">EMPTY_DATA</option>
      </select>
    </label>
    <p className="text-sm text-text-secondary">Local display fixtures only. HTTP error, permission and timeout scenarios require a verified transport contract.</p>
    <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminDashboardOverviewMain key={scenario} {...displayInput}/></Suspense>
  </section>;
}
