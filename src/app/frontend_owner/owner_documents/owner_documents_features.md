# Owner Documents — Domain Map

**Migration status:** PARTIAL — S13A canonical directory leaf relocated; S13B domain/navigation closure pending

## Ownership

Documents. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `documents`

## Candidate autonomous capabilities

- `documents_directory`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Legacy /frontend_owner/documents now delegates by query-preserving redirect; canonical leaf owns the business implementation.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## S13A — Documents Directory

Original sample Document Vault moved to documents_directory, with Main, header, modal, filters, grid, card, status badge, file icon, hook, types, constants, route configuration and leaf documentation. No real upload/download/verification contract inferred. Student bill upload, Student API empty documents field, and property domain sources stay independently owned. Legacy route retained as redirect; sidebar still references it until S13B. Source-only migration; existing theme exceptions retained. Ledger: 18 physical paths (16 added, 2 modified). No runtime/build/backend/security/CI or exhaustive content scan.
