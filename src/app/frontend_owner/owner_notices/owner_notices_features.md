# Owner Notices — Domain Map

**Migration status:** STRUCTURAL_MIGRATION_COMPLETE — S12A1–S12A3 (Owner source scope)

## Ownership

Notices. Pure frontend domain with the planned independent notices_announcements leaf; backend aggregate contracts unverified.

## Existing sources

- `notices`
- `owner_notices`

## Canonical frontend capability

- `notices_announcements`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Canonical routes authoritative; preserve original route aliases.
- Source documentation reconciled. Five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.


## S12A1 — Sample notices
Canonical notices_announcements/sample owns original local wizard and five fixtures, search, audience selection, preview and local publish alert. Legacy notices route forwards queries. Notifications Inbox/Preferences and stored OwnerNoticesMain unchanged. No actual delivery contract inferred. 17 physical paths (15 added, 2 modified).


## S12A2 — Stored notices and broadcasts
Stored communication Main split into seven visual sections and local orchestration hook, types and constants. Original spg_notices and spg_broadcast_history semantics, property filtering, CRUD, soft delete, simulated broadcast history and timers retained. No actual delivery or HTTP contract. Old business component removed; domain root retains stored default by redirect. Sample and Notifications unchanged. 17 physical paths (12 added, 4 modified, 1 deleted).


## S12A3 — Domain and navigation closure
Pure domain root retains stored communication default; domain layout links sample and stored views. Sidebar and Dashboard Notices action retain sample destination via canonical domain route config. Sidebar matches both canonical descendants. Role NOTICES points to stored communication; previously registered /owner/notices string had no corresponding route in inspected tree and now explicitly redirects to stored view (decision based on existing owner_notices root default). Original /frontend_owner/notices sample and /frontend_owner/owner_notices stored entries retained as query-preserving redirects. All leaf business code and Notifications domain unchanged. Receiving-side Inbox and Channel Preferences stay separate; no dispatch pipeline, backend aggregate or persistence contract inferred. Targeted reference inspection, not exhaustive repo-wide; existing Next routing conventions used. No runtime/build, backend, security, CI, standalone or theme qualification. S12A3 ledger: 15 physical paths (5 added, 10 modified). All three batches independently within 18. Structural phase complete in requested scope.
