# Owner Audit Logs — Domain Map

**Migration status:** PARTIAL — S15A Audit Logs leaf structurally migrated; S15B domain closure pending

## Ownership

Audit Logs. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `activity_audit`

## Candidate autonomous capabilities

- `audit_logs`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Relocated screen: `audit_logs/owner_audit_logs_components/OwnerAuditLogsMain.tsx`.
- Preserved inventory: Audit activity records, search, module filter, desktop table, mobile activity cards, status and action icons, refresh/export and pagination controls, empty states.
- Open findings: Refresh, export and pagination controls lack functional closure; records are hardcoded mocks. Audit API, retention and permission contracts are not verified.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## RBG-S15A1 — Audit Logs decomposition
Original local sample viewer split into Main, header, filters, desktop table, mobile cards/card, status/action icons and pagination, typed hook/constants. All ten fixtures, seven module options, search and original placeholder/inert behavior retained. Existing cross-domain audit writers and shared storage/Superadmin reader remain independent; no verified Owner reader contract. 18 physical paths (12 added, 5 modified, 1 deleted). Config/contracts naming and route references pending S15A2. Source-only.

## RBG-S15A2 — Audit Logs leaf closure
Canonical prefixed contracts and URL configuration replace generic paths. Existing sidebar/root imports updated, Dashboard action points to the same canonical leaf, legacy Next redirect unchanged in meaning. Existing audit event writers in OwnerRooms, OwnerTeam, owner_properties/OwnerCreate, owners/OwnerCreate and OwnerUpdate, shared seed/storage and Superadmin auditApi are not owned by the local sample viewer and remain unchanged. Inspected all 26 Owner API source paths and related shared/Superadmin and Dashboard sources; default-branch code search has no results and does not establish exhaustive target-branch consumer closure. 14 physical paths (2 added, 10 modified, 2 deleted). No runtime/build/backend/security/CI or full qualification. S15B domain closure pending.
