# Owner Audit Logs — Domain Map

**Migration status:** STRUCTURAL_MIGRATION_COMPLETE — S15A–S15B (Owner source scope)

## Ownership

Pure routing domain; audit_logs owns the existing sample activity viewer. Shared audit producers and storage are separate; no verified Owner audit reader contract.

## Existing sources

- `activity_audit`

## Canonical frontend capability

- `audit_logs`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Relocated screen: `audit_logs/owner_audit_logs_components/OwnerAuditLogsMain.tsx`.
- Preserved inventory: Audit activity records, search, module filter, desktop table, mobile activity cards, status and action icons, refresh/export and pagination controls, empty states.
- Open findings: Refresh, export and pagination controls lack functional closure; records are hardcoded mocks. Audit API, retention and permission contracts are not verified.
- Structural documentation reconciled; full five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## RBG-S15A1 — Audit Logs decomposition
Original local sample viewer split into Main, header, filters, desktop table, mobile cards/card, status/action icons and pagination, typed hook/constants. All ten fixtures, seven module options, search and original placeholder/inert behavior retained. Existing cross-domain audit writers and shared storage/Superadmin reader remain independent; no verified Owner reader contract. 18 physical paths (12 added, 5 modified, 1 deleted). Config/contracts naming and route references pending S15A2. Source-only.

## RBG-S15A2 — Audit Logs leaf closure
Canonical prefixed contracts and URL configuration replace generic paths. Existing sidebar/root imports updated, Dashboard action points to the same canonical leaf, legacy Next redirect unchanged in meaning. Existing audit event writers in OwnerRooms, OwnerTeam, owner_properties/OwnerCreate, owners/OwnerCreate and OwnerUpdate, shared seed/storage and Superadmin auditApi are not owned by the local sample viewer and remain unchanged. Inspected all 26 Owner API source paths and related shared/Superadmin and Dashboard sources; default-branch code search has no results and does not establish exhaustive target-branch consumer closure. 14 physical paths (2 added, 10 modified, 2 deleted). No runtime/build/backend/security/CI or full qualification. S15B domain closure pending.

## RBG-S15B — Domain structural closure
Baseline 7b1104683aead3d39c82149b4a8355f16733c816. Pure route config composes existing leaf constants; root defaults to logs with all query values forwarded, layout remains pass-through. Sidebar label/icon/order and Dashboard destination unchanged; sidebar active for root/descendants; role AUDIT config entry points to canonical leaf. Existing Next legacy redirect preserved, no invented public alias.

Ownership evidence rechecked on baseline: OwnerRooms (ROOM_CREATED, ROOM_DELETED), OwnerTeam (STAFF_CREATED), owner_properties/OwnerCreate (PROPERTY_CREATED), owners/OwnerCreate (OWNER_CREATED), owners/OwnerUpdate (PLAN_UPGRADED_SELF_SERVE, OWNER_STATUS_CHANGED, PASSWORD_RESET, INTERNAL_NOTE) are nine existing shared storage write sites. STORAGE_KEYS.AUDIT_LOGS is spg_audit_logs; shared seed writes the collection. Superadmin auditApi reads/writes that collection with its own local demo contract; SuperadminAuditLogsLegacyAdapter.test.ts is an actual consumer (source inspected, not run). Superadmin sample hook uses MOCK_AUDIT_LOGS separately. Owner viewer only imports its local fixtures/hook; no verified owner-scoped audit reader, event mapping or permissions inferred. Shared writers, storage, diagnostic logger and Superadmin sources unchanged. Do not relocate or normalize these contracts.

Targeted route/service inspection only; broader 71-path consumer scan stopped at connector call limit. Default-branch search from S15A cannot establish exhaustive target-branch reference closure. No leaf executable changes. Ledger: 14 physical paths (1 added, 13 modified, 0 deleted). Structural phase complete in requested scope; full rulebook/theme/delivery qualification, runtime/build/backend/security/CI excluded.
