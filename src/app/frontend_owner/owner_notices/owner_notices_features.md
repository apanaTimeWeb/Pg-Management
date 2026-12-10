# Owner Notices — Domain Map

**Migration status:** IN_PROGRESS — S12A1–S12A2 sample and stored communication relocated; navigation closure pending

## Ownership

Notices. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `notices`
- `owner_notices`

## Candidate autonomous capabilities

- `notices_announcements`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.


## S12A1 — Sample notices
Canonical notices_announcements/sample owns original local wizard and five fixtures, search, audience selection, preview and local publish alert. Legacy notices route forwards queries. Notifications Inbox/Preferences and stored OwnerNoticesMain unchanged. No actual delivery contract inferred. 17 physical paths (15 added, 2 modified).


## S12A2 — Stored notices and broadcasts
Stored communication Main split into seven visual sections and local orchestration hook, types and constants. Original spg_notices and spg_broadcast_history semantics, property filtering, CRUD, soft delete, simulated broadcast history and timers retained. No actual delivery or HTTP contract. Old business component removed; domain root retains stored default by redirect. Sample and Notifications unchanged. 17 physical paths (12 added, 4 modified, 1 deleted).
