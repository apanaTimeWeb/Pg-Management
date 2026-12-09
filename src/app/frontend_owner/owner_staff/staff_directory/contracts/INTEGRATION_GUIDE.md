# Owner Staff — Integration Guide (S07L)
**Status: PARTIAL_CHECKPOINT / RELEASE_BLOCKED.** Baseline dfa07eaf452a9574db4b2ede9ab014bba666ee28; candidate tree contains only this bounded checkpoint. No new routes or staff HTTP APIs. Never use real staff data in current demo.

## Route preservation
| Entry | Current intended destination | Evidence |
|---|---|---|
| owner_staff root | staff_directory | existing domain redirect |
| staff_directory, ?view=managers, ?view=cooks | sample views | existing page selection |
| staff_directory?view=team | scoped Team | existing page selection |
| staff_directory/create | existing creation form | Team add and empty-state links now target canonical config.create |
| staff_directory/[id] | existing owner-scoped detail | Team card now uses config.details with encoding |
| frontend_owner/owner_team, /[id], /owner_create | existing canonical redirects with original query preservation | kept; exact isolated redirect checks |
| /frontend_owner/staff/all, /managers, /cooks | existing Next config redirects | unchanged |
| /owner/team/create, /owner/team/:id | unresolved old destinations, no new alias | legacy config kept for compatibility; no longer used by live Team controls |
| /manager/login, /staff/login | legacy unverified credential handoff paths | unchanged and disclosed |

Canonical entries already exist under the same owner parent layout. No route registration, sidebar activation, new alias or guard relaxation. Owner parent is demo client guard, not authorization. Old links that contain q remain historical URL data; Team no longer reads or writes q or page. Search and pagination reset on remount deliberately. Preserve role/property filters and 300ms local search; no URL shareability for PII. Do not delete legacy redirects/facades until full branch-wide references and runtime behavior verified. Code search covers default branch only, so complete reference closure is NOT_VERIFIED.

## Host prerequisites and integration
Copy leaf plus parent shell in existing host, retain documented package/alias configuration, real OwnerTeam bridge, property context, Pagination, Next/React/Lucide and global theme. The sample factories and read-only preview never replace production bridge. Existing shared service uses browser storage and client session; this is only a demo. For real deployment first implement verified authoritative authentication, scoped staff CRUD, property authorization, hashing/invitation, first-login enforcement, transaction/idempotency, session revocation and transport/cache teardown. No endpoint names prescribed. Only then implement actual query keys, API envelope and MSW handlers based on agreed contract. Do not register a preview route. Do not introduce global declaration shadowing.

## Host verification commands (not executed here)
```sh
npm ci
npm exec tsc -- --noEmit
npm run lint
npm run test -- src/app/frontend_owner/owner_staff/staff_directory src/app/api/auth/tests
npm run build
npm audit --audit-level=high
```
Run approved secret scan, source-map/CSP/PII and security gates, CODEOWNERS review, branch protection and mirrored Playwright E2E after creating genuine specs. Test seven widths (320/375/425/768/1024/1440/1920), light/dark contrast and keyboard. Test authorized demo list/filter/page/detail/create, denial and owner change, password masking, native dialog, unsaved navigation and old redirects in synthetic-only environment. Verify no new PII search URL writes, no historical URL rehydration, no raw telemetry and no unintended route changes. Browser back/forward and unsaved router navigation remain open. No real credentials.

## Sequencing remaining work
P0: backend and demo containment; host typecheck/build and route/runtime validation; legacy references and isolation; no release while open. P1: RHF/Zod/i18n and full dirty guard; full async states, WCAG, stress/coverage/E2E, observability and CI gates. Structural review of 27 executable source files must not arbitrarily split single-entity workflow. See RE_AUDIT_CHECKLIST_RESULT.md in contracts/ for current gate ledger. These two explicit deliverables reside in contracts/ to avoid loose root files; host E2E artifacts still absent. No standalone ZIP or release qualification claim.
