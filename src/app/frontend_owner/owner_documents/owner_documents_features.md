# Owner Documents — Domain Map

**Migration status:** STRUCTURAL_MIGRATION_COMPLETE — S13A–S13B (Owner source scope)

## Ownership

Documents. Pure frontend domain container; documents_directory is the existing independent frontend capability. Backend aggregate/identity contracts are unverified.

## Existing sources

- `documents`

## Canonical frontend capability

- `documents_directory`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Legacy /frontend_owner/documents now delegates by query-preserving redirect; canonical leaf owns the business implementation.
- Structural documentation reconciled. Full rulebook qualification, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## S13A — Documents Directory

Original sample Document Vault moved to documents_directory, with Main, header, modal, filters, grid, card, status badge, file icon, hook, types, constants, route configuration and leaf documentation. No real upload/download/verification contract inferred. Student bill upload, Student API empty documents field, and property domain sources stay independently owned. Legacy route retained as redirect; sidebar still references it until S13B. Source-only migration; existing theme exceptions retained. Ledger: 18 physical paths (16 added, 2 modified). No runtime/build/backend/security/CI or exhaustive content scan.

## S13B — Domain and structural closure

Pure domain page redirects to canonical directory preserving repeated/unrelated query values; pass-through layout preserves the existing role shell and does not invent a second tab. Sidebar label/icon/order unchanged and now uses canonical domain URL configuration with descendant matching. Role OWNER_URLS.DOCUMENTS is a new config entry for the existing canonical leaf, not a new public alias. S13A legacy redirect remains unchanged. Existing Student invoice bill upload, empty Student API documents field, property photo URL workflow and Admissions Verification status filter remain independent; no Vault service integration inferred. Leaf interactive elements and critical status/empty indicators have module-scoped data-testid attributes; visual classes and business handlers unchanged. Ledger: 18 physical paths (5 added, 13 modified). Targeted navigation and ownership reference inspection, not exhaustive repository-wide content scan. Role shell's pre-existing size/architecture issues and legacy leaf theme exceptions not repaired here. Runtime/build/backend/security/CI and delivery qualification not performed. Structural phase complete in requested scope.
