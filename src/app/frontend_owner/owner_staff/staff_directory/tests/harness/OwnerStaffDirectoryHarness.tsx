import { OwnerStaffDirectorySampleTable } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectorySampleTable';
import { OwnerStaffDirectoryDetailsProfile } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryDetailsProfile';
import { OwnerStaffDirectoryDetailsEmployment } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryDetailsEmployment';
import { OwnerStaffDirectoryDetailsPermissions } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryDetailsPermissions';
import { OwnerStaffDirectoryDetailsBranches } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectoryDetailsBranches';
import { createOwnerStaffDirectorySampleRows, createOwnerStaffDirectoryPreviewMember } from '@/app/frontend_owner/owner_staff/staff_directory/mocks/fixtures/owner_staff_directory.fixtures';
import type { OwnerStaffDirectoryPreviewScenario } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';

/** Test-only presentation harness. No route, session, store, production bridge or network. */
export function OwnerStaffDirectoryHarness({ scenario }: { scenario: OwnerStaffDirectoryPreviewScenario }) {
  if (scenario === 'UNAUTHORIZED') return <p role="status">Preview access denied.</p>;
  if (scenario === 'LOCAL_ERROR') return <p role="alert">Preview data unavailable.</p>;
  if (scenario === 'LOADING') return <p role="status" aria-busy="true">Loading preview…</p>;
  if (scenario === 'EMPTY_DATA') return <OwnerStaffDirectorySampleTable filteredStaff={[]} />;
  if (scenario !== 'ACTIVE_RECORDS') return <p role="alert">Unknown preview scenario.</p>;
  const member = createOwnerStaffDirectoryPreviewMember();
  return <section aria-label="Synthetic staff preview" className="space-y-4">
    <p role="note">Synthetic presentation preview only. No real accounts or authorization.</p>
    <OwnerStaffDirectorySampleTable filteredStaff={createOwnerStaffDirectorySampleRows()} />
    <OwnerStaffDirectoryDetailsProfile member={member} />
    <OwnerStaffDirectoryDetailsEmployment member={member} />
    <OwnerStaffDirectoryDetailsBranches assignedProps={[{ id: 'fixture-property', name: 'Fixture property' }]} />
    <OwnerStaffDirectoryDetailsPermissions member={member} />
  </section>;
}
