# Owner Owner authentication (infrastructure) — Domain Map

**Migration status:** PARTIAL — S20A–S20C complete; S20D1 canonical role guard established; service/session/guard-helper consumer reconciliation and final closure pending.

## Ownership

Owner authentication (infrastructure). Role infrastructure, not counted as a business sidebar domain.

## Existing sources

- `owner_login`
- `owner_first_login`
- `owner_lib/owner_auth`
- `owner_auth_components/OwnerAuthRequireOwner.tsx` and `owner_auth_hooks/useOwnerAuthGuard.ts` (canonical role guard); `owner_components/OwnerRequireOwner.tsx` temporarily retained as a composition adapter
- `owner_auth_components/OwnerAuthForcePasswordChangeModal.tsx` (canonical shared modal; former owner_components/OwnerForcePasswordChangeModal.tsx removed)

## Candidate autonomous capabilities

- `auth_login`
- `auth_first_login`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## S20A — Owner Login
- Baseline 49db512a152e6f5c5bd7de0ece8265d990f4cae2. Canonical auth_login owns Main, Brand, Form, Demo, Hero, local hook, presentation types, defaults, URL config, page and original loading/error presentation. Legacy physical owner_login page composes the same canonical Main and keeps original boundary files and generic URL config for later closure. Legacy business component deleted. No new alias or guard behavior; both physical routes inherit same role layout.
- Existing synchronous OwnerAuth.login(expectedRole owner), setSession, mustChangePassword redirect targets, error fallback and loading sequence retained. Existing native required email/password, controlled inputs, visibility toggle, live demo text and desktop/mobile ThemeToggle remain. No validation or persistence added.
- OwnerAuth and OwnerSession also consumed by first login/role guard/host; shared frontend_login has separate LoginAuth/LoginSession and forced-password modal uses them. Unified login has distinct role selection/timers/redirect and is untouched. HTTP auth/login route is existing 501 placeholder, not wired. No service relocation. Existing demo-only/browser storage behavior and existing live password display retained as legacy debt, not production qualification.
- Source evidence: guard matches /owner/login while old physical path is /frontend_owner/owner_login; no physical /owner/login route or alias found in tree/Next config. Existing /owner/first-login and /owner/dashboard destinations also remain unchanged. Canonical route is structural only, not proof of usable login. Do not activate unresolved aliases or rewrite auth conditions in this batch. Targeted reference inspection; default-branch search not exhaustive for target branch.
- 18 physical paths, source-only; installed Next docs unavailable through connector. First login and shared auth infrastructure closure follow independently. Runtime/build/backend/security/CI and full qualification NOT_VERIFIED.

## S20B — Owner First Login
- Baseline 61eea0f2316b235ddc8cda48108440efd51d9e79. Canonical auth_first_login owns Main, Brand, Form, Hero, local hook, presentation types, URL config, page and original loading/error presentation. Legacy physical owner_first_login page composes same canonical Main; original boundaries and generic URL config retained for later closure. Legacy business component removed. No new alias or auth condition. Both entries inherit same role layout.
- Original single New Password field, empty initial value, native required validation, visibility toggle, error/loading, labels, icons, homepage stylesheet and both ThemeToggle instances preserved. No constant file necessary for primitive initial states. Original handler prevents default, clears error, sets loading, reads session, returns immediately if absent (loading remains true), calls OwnerAuth.changePassword, mutates mustChangePassword false, writes session and pushes /frontend_owner/owner_dashboard. Original catch fallback and loading reset preserved. No new validation or confirmation field.
- OwnerAuth.changePassword and OwnerSession remain shared. Forced-password modal uses separate shared frontend_login LoginAuth/LoginSession with its existing minimum-length and confirmation checks and finally reset; not merged with first-login page. Unified login, S20A auth_login and S19 navigation unchanged. No service relocation or backend wiring.
- Existing guard checks /owner/first-login, while physical legacy route is /frontend_owner/owner_first_login. No matching physical /owner/first-login or Next alias found; original legacy URL remains unresolved. Existing operational dashboard page confirmed in tree. Canonical first-login route is structural composition only; guard behavior not remediated. Targeted reference inspection; default-branch search not exhaustive.
- 16 physical paths; source-only. Installed Next docs unavailable through connector. Forced-password modal, shared auth infrastructure and domain closure follow separately. Runtime/build/backend/security/CI and full qualification NOT_VERIFIED.

## S20C — Forced Password Change modal
- Baseline 5b59b0ec3163b2d77b005c815c2dc499acda7ddf. Shared role auth infrastructure owns OwnerAuthForcePasswordChangeModal, Header, Form, local hook, presentation types and original modal-only minimum-length constant. No standalone page, URL, alias, new API or auth leaf. Legacy component removed; OwnerNavigationHost imports canonical modal directly using local alias to retain exact host function body. State initialization precedes original user/mustChangePassword visibility condition, preserving hidden-state retention; visible form passes the same user to the handler. No new reset, effect or conditional hook.
- Original two controlled password fields, native required validation, minimum six-character check before confirmation match, error strings, loading transition, synchronous shared LoginAuth.changePassword(user.id, password), LoginSession.getSession(), existing currentSession mutation and localStorage write to spg_current_session, unconditional onSuccess after optional session write, catch fallback and finally loading reset preserved. No additional role or password check. Form uses original classes, labels, icons and button state; test IDs added to interactive elements/error. Header and modal wrappers preserved.
- External infrastructure dependencies retained: frontend_login/login_lib/login_api/LoginAuth.ts and frontend_login/login_lib/login_auth/LoginSession.ts (shared unified login service/session; existing browser-storage behavior), @/lib/types SessionUser, React and lucide-react. OwnerNavigationHost is the inspected direct consumer. OwnerAuth, OwnerSession, role guard/provider order, unified login, S20A/S20B leaves and S19 navigation behavior unchanged. No service consolidation or backend binding. Existing role URL mismatch and auth debt remain for separate scope; no alias activation.
- Targeted consumer inspection; default-branch code search returned no matches, not exhaustive. Installed Next docs unavailable via connector. Source-only; runtime/build/backend/security/CI and full qualification NOT_VERIFIED.

## S20D1 — Shared role guard and consumer impact inventory
- Baseline a404dec56e54d0d5f9de573016613fec9d078165. Extract existing OwnerRequireOwner state/effect into useOwnerAuthGuard and presentation into OwnerAuthRequireOwner. Role layout imports canonical component directly under original local identifier; role metadata, children and provider nesting unchanged. Legacy guard file remains a thin JSX composition adapter (not a re-export or second guard implementation), pending complete reference inventory. Original loading text/classes and fragment preserved; loading test ID added. Original seedIfNeeded before session read, owner-role check, pathname.includes conditions, redirects, effect dependencies [router, pathname], early returns and authorization behavior remain exactly as before. No new alias, guard rule, session effect or state reset.
- Shared OwnerAuth.ts, OwnerSession.ts and OwnerGuards.ts remain at their original paths, byte-for-byte unchanged. These expose existing login/logout/currentUser/changePassword, getSession/setSession/clearSession and requireRole respectively. Existing db and STORAGE_KEYS dependencies, storage key, tenant-to-student migration, mock seed and property context remain untouched. Shared frontend_login LoginAuth/LoginSession stay independent; forced-password modal retains its existing consumers. No new API facade, duplicate service, temporary re-export or persistence.
- Target-branch tree is non-truncated (1,900 JS/TS source files, 731 Owner TS/TSX). Successfully inspected 21 non-auth Owner hooks, 25 other owner_lib sources and 75 non-auth Owner Main components, plus named guard/auth/layout/context/host/seed/storage dependencies. GitHub code search returned no results and indexes the default branch, not a reliable target-branch inventory; an oversized batch of blob reads exceeded the connector call limit. Full repository-wide consumer inventory is NOT_VERIFIED; do not delete shared sources or relocate session until complete reference inspection. Confirmed at least 24 original direct OwnerSession consumers at baseline (including guard, now canonical hook), and five OwnerAuth consumers. Session migration cannot be atomic within 18 paths even for this known subset. Inspect remaining files/import forms before planning staged migration; no re-export facade or duplicate implementation approved. S20D1 is partial progress, not shared-auth closure.

### Confirmed direct reference inventory (baseline; not exhaustive)
Session imports: OwnerRequireOwner; OwnerGuards; OwnerPropertyContext; OwnerNavigationHost; owner_mock_seed (relative import); useOwnerAuthLogin; useOwnerAuthFirstLogin; useOwnerComplaintsTicketsOversight; useOwnerFoodMenu; useOwnerNoticesAnnouncements; useOwnerReportsBusinessIntelligence; useOwnerSettingsConfiguration; OwnerTeam; OwnerAttendanceRecordsStaffMain; OwnerFinanceMain; OwnerPayrollDisbursementsMain; OwnerPropertiesDirectoryCreateMain; OwnerPropertiesDirectoryDetailsMain; OwnerPropertiesDirectoryMain; OwnerRoomsDirectoryDetailsMain; OwnerRoomsDirectoryMain; OwnerStudentsDirectoryDetailsMain; OwnerStudentsDirectoryMain; OwnerSubscriptionPlansMain.
OwnerAuth imports: useOwnerAuthLogin; useOwnerAuthFirstLogin; OwnerStudentsDirectoryDetailsMain; OwnerStudentsDirectoryMain; OwnerSubscriptionPlansMain. requireRole definition inspected; complete consumer inventory pending. Role layout directly consumes guard. Other-role/external references are not ruled out. Full branch scan or equivalent trusted reference index required before deletion.
- Installed Next docs unavailable via connector. Source-only; runtime/build/backend/security/CI and full qualification NOT_VERIFIED.
