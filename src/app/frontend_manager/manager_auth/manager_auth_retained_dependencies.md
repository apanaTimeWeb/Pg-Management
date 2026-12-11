# Batch 13 retained authentication dependency inventory

Baseline: 9cd990efddd8be1a10dd024480a8a31b6b457b95. Complete recursive tree inventory: 2141 TS/TSX/JS/JSX/MJS/CJS sources, 400 Manager TS/TSX/JS/JSX sources. Targeted commit-pinned reads, not exhaustive repository-wide source closure. Broad connector scan exceeded call limit; no default-branch search treated as closure.

| Retained source | Verified dependencies/consumers | Blocker |
|---|---|---|
| manager_lib/manager_api/ManagerAuth.ts | ManagerApi relative import and spread; sign-in and first-login use ManagerApi | All direct and transitive ManagerApi consumers and cross-role imports not exhausted |
| manager_lib/manager_auth/ManagerSession.ts | Login, first login, ManagerGuards, ManagerRequireManager, useManagerSession, ManagerPropertyContext, ManagerLayout, dashboard overview hook | All relative/absolute imports, tests and cross-role consumers not exhausted |
| manager_lib/manager_auth/ManagerGuards.ts | requireRole delegates to getSession | All requireRole and legacy adapter consumers not exhausted |
| manager_components/ManagerRequireManager.tsx | Manager root layout; pathname-based role redirect | Guard and route compatibility not fully closed |
| manager_components/manager_hooks/useManagerSession.ts | ManagerLayout, finance fees hook, settings configuration hook | All consumers not exhausted |
| manager_components/ManagerForcePasswordChangeModal.tsx | ManagerLayout; shared LoginAuth and LoginSession | Host integration and callback semantics retained |
| manager_components/ManagerPropertyContext.tsx | Manager root layout, ManagerLayout, dashboard overview, finance fees, settings configuration, students documents | Role infrastructure with wider consumers; no relocation |
| frontend_login/login_lib/login_api/LoginAuth.ts; login_auth/LoginSession.ts; LoginGuards.ts | Shared modal imports; LoginGuards uses LoginSession | Cross-role closure not established |

Targeted additional source reads: Manager admissions application/enquiry hooks, finance expenses, students directory and documents hooks; Owner, Parent, Staff, Student, Superadmin role layouts, root providers, Owner login and Staff login. Manager root guard → i18n → property provider → layout preserved; root providers retain seed/theme/query infrastructure. ManagerI18n storage key and navigation/logout preserved. Proxy and next.config unchanged. No duplicate service or facade introduced.

ManagerAuth and LoginAuth have closely overlapping behavior; ManagerSession and LoginSession share storage key and legacy tenant migration; their source expressions differ. Do not consolidate based on similarity alone. ManagerAuth.currentUser parses without catch, ManagerSession catches parse errors; preserve distinction. Manager login calls ManagerApi.login then setSession; first login uses ManagerApi.changePassword then mutates and persists session. Forced modal uses shared LoginAuth, length and confirmation checks, shared session read, direct storage write and callback; preserve separate behavior. Property provider can remain loading on null session; shell mount-only session snapshot and no-op modal success callback retained. ManagerApi missing OwnerFood import remains pre-existing. No runtime, security audit or functional repair performed.


## E.02b current-state note

The table above is historical Batch 13 evidence. `ManagerAuth.ts` now lives at `manager_auth/manager_auth_api/ManagerAuthApi.ts`; only its import in ManagerApi changed. The original service blob and spread contract are unchanged. The forced password modal was relocated in E.02a. ManagerSession remains role-scoped plumbing, and aggregate and cross-role coupling remain open.
