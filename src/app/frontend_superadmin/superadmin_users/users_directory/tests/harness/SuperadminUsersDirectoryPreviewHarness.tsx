'use client';
import { SUPERADMIN_USERS_DIRECTORY_PREVIEW_SCENARIOS, resolvePreviewScenario } from '@/app/frontend_superadmin/superadmin_users/users_directory/mocks/scenarios/superadmin_users_directory.scenarios';
import type { SuperadminUsersDirectoryPreviewScenario } from '@/app/frontend_superadmin/superadmin_users/users_directory/mocks/scenarios/superadmin_users_directory.scenarios';
import { Suspense, useState } from 'react';
import { SuperadminUsersDirectoryMain } from '@/app/frontend_superadmin/superadmin_users/users_directory/components/SuperadminUsersDirectoryMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no navigation shim needed.
import type { SuperadminUsersDirectoryHostInput } from '@/app/frontend_superadmin/superadmin_users/users_directory/contracts/host-stubs';
export function SuperadminUsersDirectoryPreviewHarness(input: SuperadminUsersDirectoryHostInput = {}) {
  const [scenario, setScenario] = useState<SuperadminUsersDirectoryPreviewScenario>(SUPERADMIN_USERS_DIRECTORY_PREVIEW_SCENARIOS.ACTIVE_RECORDS);
  const displayInput: SuperadminUsersDirectoryHostInput = scenario === SUPERADMIN_USERS_DIRECTORY_PREVIEW_SCENARIOS.EMPTY_DATA ? { ...input, records: [] } : input;
  return <section className="min-w-0 space-y-3">
    <label className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">Preview scenario
      <select aria-label="Preview scenario" className="min-h-[44px] rounded-md border border-border bg-card px-3 text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" value={scenario} onChange={event => setScenario(resolvePreviewScenario(event.target.value))}>
        <option value={SUPERADMIN_USERS_DIRECTORY_PREVIEW_SCENARIOS.ACTIVE_RECORDS}>ACTIVE_RECORDS</option>
        <option value={SUPERADMIN_USERS_DIRECTORY_PREVIEW_SCENARIOS.EMPTY_DATA}>EMPTY_DATA</option>
      </select>
    </label>
    <p className="text-sm text-text-secondary">Local display fixtures only. HTTP error, permission and timeout scenarios require a verified transport contract.</p>
    <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminUsersDirectoryMain key={scenario} {...displayInput}/></Suspense>
  </section>;
}
