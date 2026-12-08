# Dashboard Overview — Forbidden imports and behavior

Scope: `src/app/frontend_admin/admin_dashboard/dashboard_overview/`; mirror E2E may target its URLs but must not be a production dependency. B05-EX-001 is sequencing only.

| Forbidden | Reason / required alternative |
|---|---|
| `@/app/frontend_owner/**`, any other role (`frontend_login`, manager, staff, student, cook, parent, superadmin) | Legacy role/session/API imports couple identity and leak tenant boundaries. Use verified host contract when authorized. |
| `@/app/frontend_admin/admin_navigation/**` or any other Admin capability, `../components`, `../common`, parent shared business folder | Strict WET, no sibling or role-level business imports; navigation intent via local route config only. |
| `@/lib/storage/db`, `@/lib/storage/keys`, `getSession`, `seedIfNeeded`, `runSeed`, demo credentials | Browser storage is not authorization or aggregate source. No business local/session storage. |
| `mocks/**`, `tests/**`, `msw/browser`, `msw/node`, or harness bootstrap from route/components/hooks/API/config/types/schema | Test-only direction: harness consumes leaf, never reverse. Reserved `.invalid` request cannot be used for production fallback. |
| `@/lib/api` or other host module until exact contract verified | No fabricated ambient declarations or speculative endpoint, role mapping or cookie authorization. |
| `router.push`/Link to unfinished leaf, automatic first-property selection | Keep route intents disabled; only enable after verified target, identity and scope. |
| fabricated chart history, staff count as attendance, wallet sum as revenue, hardcoded admissions, unverified annual projection | Preserve nullable data, explicit fixture provenance and financial caveat. |
| raw names/contacts/passwords/error messages, `dangerouslySetInnerHTML`, production console logs | Mask names, plain safe text; backend must sanitize detail fields. |
| stale cross-tenant cache, generic query key, placeholderData, optimistic financial updates | Full scope key, explicit empty/loading/error, authoritative server response; cancel/clear on host session change. |
| raw color classes/hex/RGB, unguarded motion, hidden/inert enabled CTA | Semantic theme contract, accessible disabled action, explicit state. |
| importing a barrel or adding sub-submodule | Direct file imports, depth one; components are internal views. |
| enabling B06 guard or production B07 hook, changing role enum, merge/deploy | Only future approved host/security batch after gates. No production bypass even for tests. |

Allowed graph: local leaf imports; React, TanStack Query, Zod; MSW, React DOM, next-themes, Vitest, testing-library confined to tests/mocks. Framework route uses local Main, parent root security external to leaf. Test harness local worker and dedicated client are not auth. Static AST scan verifies declared import targets, not complete repository transitive runtime graph. Review dynamic import/require, alias resolution, generated chunks and dependency security before release. No cross-feature shared stores, business helpers or re-exports. Keep B06–08 immutable in Batch 09.
