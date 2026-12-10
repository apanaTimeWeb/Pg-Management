# Attendance records — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S05B.

## Structural findings and bounded closure
1. Student attendance business implementation lived directly in legacy `attendance/page.tsx`; moved into canonical student component.
2. Staff attendance business implementation lived in domain-level `owner_attendance_components/OwnerAttendanceMain.tsx`; moved into canonical staff component with temporary compatibility re-export.
3. Canonical attendance leaf route was missing; route entry created.
4. Domain root previously rendered business UI directly instead of redirecting; changed to preserve its staff destination through a thin redirect.
5. Domain layout lacked attendance navigation; independent student/staff view links added.
6. Canonical typed route config missing and sidebar used legacy literal path; typed routes established and sidebar updated.
7. Domain forbidden/theme and leaf documentation trio missing; partial evidence-based documentation added (canonical 22-section closure pending).
8. Host contract inventory absent; verified existing import inventory declared (standalone compilation NOT_VERIFIED).

## Preserved behavior
- Student: sample attendance, date input, search, present/absent/leave metrics, row marking, bulk-mark confirmation, filter control, empty state.
- Staff: staff and attendance reads by owner/date, selected-property filter, name/role search, pagination, timestamp/status display, loading and empty states.
- Separate student and staff route views; no data merger. Existing source model and service behaviors retained.

## Open findings
- Student date selector is not applied to the sample-record filter; filter control lacks a handler. Bulk-mark prompt says unmarked but implementation updates absent records. Local state only; no verified student attendance service contract.
- Staff reads existing browser-store services and role context, contains ts-nocheck and any usage, and matches attendance by staffUserId without verifying staffId fallback/property distinction. Existing loading and error handling limitations remain.
- Student and staff aggregate/workflow independence needs verified contracts before final domain qualification. This is one provisional structural leaf, not proof of a shared aggregate.
- Temporary compatibility adapter, root URL config and loading/error boundaries remain. Canonical docs, local schema/API, localization, MSW, tests, standalone harness and runtime verification pending.

Baseline: `7daaf0f756398eb206fbaf32873f226da06c3721`. RBG file budget: 17 changed paths (additions + modifications + deletions). No final architecture compliance claim.

## RBG-S21D — Legacy shared operational demo seed
`owner_attendance_records_mocks/fixtures/OwnerAttendanceRecordsSeedFixtures.ts` contains the original `spg_staff_attendance` browser demo seed records as a fresh factory `createOwnerAttendanceRecordsSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original collection position and retains the existing storage write. Original IDs, record expressions, property relationships, and date calculations are unchanged. This is distinct from existing feature-local UI samples, API/MSW contracts and live data; no new UI wiring, status translation, storage or business behavior. Source-only; no runtime qualification.

## RBG-S22H — Staff-specific service internals
- `owner_attendance_records_utilities/OwnerAttendanceRecordsFindStaffRecord.ts` and `owner_attendance_records_types/OwnerAttendanceRecordsStaffLookupInput.ts`: one implementation of the identical first-match predicate previously in markPresent and getTodayStatus. Preserve property ID, `(a.staffUserId || a.staffId)` fallback, exact date and non-deleted filter; no new status check or normalization. The original storage read and UTC date expression remain at both call sites.
- `owner_attendance_records_utilities/OwnerAttendanceRecordsCreateStaffRecord.ts`: exact original att ID, staff user/property references, date, present status, three independent ISO timestamps, actor fields and deletion flag. Existing-record early return precedes creation and the single original insert; no additional write or audit event.
- getAttendanceByOwner retains original property owner/non-deleted filter, property ID projection and attendance date/non-deleted filter. Existing service does not independently validate a session/role/property assignment; no new guard or privilege is introduced. Owner monitoring and Staff Dashboard service calls, public contracts, student sample records, meal attendance, S07 safeguards and S21D seed factory/storage write unchanged.
- Exact inverse reconstruction of both lookup sites and the record block against baseline `c8ff6975952af4fc6eb010971cd5c921e16cb13a`; source-only, no runtime, backend, security audit or CI verification. Existing provisional leaf and release blockers remain.
