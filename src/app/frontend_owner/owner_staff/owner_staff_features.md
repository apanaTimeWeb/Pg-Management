# Owner Staff — Domain Map (RBG-S07E)

Status: **REPAIR_REQUIRED / PARTIAL / NOT_VERIFIED**. Baseline `b5695c82eab94a9a16bee092ec07137ded17eb34`.

Staff profiles, roles, property assignments, employment terms and onboarding belong to one `staff_directory/` leaf. Payroll/disbursements and accounting remain separate domains. All Staff/Managers/Cooks are local sample views, distinct from the browser-store Team view; detail/create are nested routes of that same lifecycle. No independent creation or detail submodule.

| Flow | Canonical entry | Checkpoint |
|---|---|---|
| Sample views | staff_directory/?view=managers or cooks (default all) | S07A |
| Service-backed Team | staff_directory/?view=team | S07B |
| Staff detail | staff_directory/[id] | S07C |
| Staff create | staff_directory/create | S07D |
| Consolidated audit | same routes; canonical fallback entries | S07E |

Domain root is route shell and master doc trio only. Leaf has 18 executable components after sample table/modal extraction; 2 specs, config, host inventory and leaf trio. Legacy actual routes remain query-preserving redirects; Team/details compatibility adapters remain until branch-wide reference closure. Existing card/create aliases are unresolved and not activated; cross-role login handoff strings retained. Host dependency contract and security blockers are documented in the leaf map.

Prior physical scope: A 17, B 11, C 16 (two commits), D 18. S07E candidate 18 paths. Source equivalence checks, exact hash-matched isolated Node route checks (14/14) and strict config typecheck passed; full build, Vitest, browser, authorization, standalone and full rule compliance NOT_VERIFIED. No live staff account created. P0 inherited unscoped detail and insecure local account provisioning remain. The leaf feature map holds the 22-section audit and historical checkpoint records.

## RBG-S07F — Security and tenant isolation
Browser-store staff lookup/list/create now check current active local owner, matching user/profile ownership and property membership; fallback credential removed, returned passwords stripped and new non-manager permissions cleared. Owner/route-keyed UI state and password masking added. 26 isolated service checks passed against exact Git blob; 11 authored Vitest cases not executed. Existing payroll shared service signatures preserved, no new aliases. Real server session/authorization, plaintext storage, transaction/idempotency and browser/build validation remain open. See leaf map for exact evidence and limitations. No production qualification.

S07F follow-up: Rule 23 input visibility toggle and Rule 47 credential clipboard removal; private explicit reveal and back navigation retained. 26/26 service checks re-run and 9/9 isolated JSX render/handler checks passed on hash-matched source; three new component tests authored, not run in the full project. Cumulative S07F 15/18 paths. Full runtime and backend gates remain open.

## RBG-S07G — Backend readiness audit
Existing login/register/verify placeholders now fail closed with HTTP 501 and never parse/echo request data. Staff remains browser-only demo; input and success warnings explicitly disclose this. Verified staff API, server session/tenant policy, secure invitation/password lifecycle and transaction/idempotency contracts absent in inspected tree. Shared proxy/transport and cross-role auth/guards are unchanged, with dependencies and defects in leaf audit. 45/45 isolated auth assertions, 26/26 unchanged service checks and 10/10 mocked credential checks passed; full host/build/browser not verified. Eleven physical paths; production no-go until authoritative server contracts and end-to-end verification.

## RBG-S07H — Type safety, state and validation
Typed creation form, pure validation and owner-keyed hook added; 10 leaf source suppressions removed, role icon typing hardened, stale/deleted property options filtered and pagination bounded. Preserved S07F/S07G service/security/demo disclosure and existing routes. 101 isolated checks/assertions executed (20 form/hook, 26 service, 45 auth, 10 existing credential UI), limited strict core tsc passed; 14 new persisted tests authored but not executed with installed React/Vitest. 18 paths. Rule 15B RHF/Zod, full host runtime and backend contract remain unverified. See leaf evidence and exceptions; no production approval.

## S07I–S07L consolidated closure
I: bounded UI/PII/accessibility repairs; J: local type/bridge/fixtures/preview; K: interim field validation and dirty guard; L: canonical Team links, transient private search, local filter type, branch/boundary UI, consolidated docs. All eleven historical checkpoints verified within ceiling. Current leaf has 27 executable business files; review size and lifecycle without arbitrary splits. Existing owner_team compatibility routes/facades retained, no new aliases. Production no-go: verified backend, secure credentials/tenant/cache, RHF/Zod, full host verification, legacy closure and standalone/MSW remain blocked. 154 isolated assertions + 14 static source checks at S07L; 2/14 freeze source gates pass, 0/8 portability fully verified. Leaf contracts/INTEGRATION_GUIDE.md and RE_AUDIT_CHECKLIST_RESULT.md are current authoritative closure evidence. Do not mark final release complete.

## RBG-S22F — Staff shared service structural separation
At baseline `a61b4e601dfea5641e35803c0936c2c8e3313a87`, the Staff Directory now owns the existing user/profile ownership predicate and staff-profile construction (including manager-only permission normalization) in `owner_staff_directory_utilities/`. `owner_lib/owner_api/OwnerTeam.ts` retains its existing public exports, session checks, storage orchestration, identity creation, property validation, password redaction and audit writes. The S07 host bridge, presentation contracts, routes and safeguards are unchanged. Source-only reconstruction; no runtime, backend, security audit or CI verification in this batch. Existing production and portability blockers remain.
